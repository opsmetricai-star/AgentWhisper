// Runs the schema in an in-process Postgres (PGlite) with a minimal stand-in for Supabase auth,
// then checks row level security, credit limits and agent limits.
import fs from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
await db.exec(`
  create role anon; create role authenticated; create role service_role bypassrls;
  create schema auth;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text, raw_user_meta_data jsonb default '{}');
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  grant usage on schema auth to authenticated, anon;
`);
await db.exec(fs.readFileSync(new URL("../supabase/migrations/0001_init.sql", import.meta.url), "utf8"));

let failed = 0;
const check = (name, ok) => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}`); if (!ok) failed++; };
const rejects = async (sql) => { try { await db.query(sql); return false; } catch { return true; } };
const asUser = async (id) => { await db.exec(`reset role; select set_config('test.uid','${id}',false); set role authenticated;`); };

const mk = async (email) => (await db.query(`insert into auth.users (email, raw_user_meta_data) values ('${email}', '{"company":"${email}"}') returning id`)).rows[0].id;
const a = await mk("a@example.test"), b = await mk("b@example.test");
const org = async (u) => (await db.query(`select org_id from memberships where user_id='${u}'`)).rows[0].org_id;
const oa = await org(a), ob = await org(b);
check("signup creates organization, membership and free subscription", oa && ob && oa !== ob);

await asUser(a);
const rec = (await db.query(`insert into records (org_id, kind, title) values ('${oa}','conversation','A call') returning id`)).rows[0].id;
check("member can create a record", !!rec);
check("cannot create records in another org", await rejects(`insert into records (org_id,kind,title) values ('${ob}','conversation','x')`));
check("cannot upgrade own plan", await rejects(`update subscriptions set plan='pro' where org_id='${oa}'`));
check("cannot insert usage directly", await rejects(`insert into usage_events (org_id, feature) values ('${oa}','x')`));
check("cannot read leads", await rejects(`select * from leads`));
for (let i = 0; i < 25; i++) await db.query(`select consume_credit('${oa}','test')`);
check("free plan stops after 25 credits", await rejects(`select consume_credit('${oa}','test')`));
await db.query(`insert into records (org_id,kind,title) values ('${oa}','agent','one')`);
check("free plan limited to one agent", await rejects(`insert into records (org_id,kind,title) values ('${oa}','agent','two')`));

await asUser(b);
check("other org cannot see records", (await db.query(`select * from records`)).rows.length === 0);
check("other org cannot spend your credits", await rejects(`select consume_credit('${oa}','test')`));
check("cannot attach a child to another org's record", await rejects(`insert into records (org_id,kind,title,parent_id) values ('${ob}','session','x','${rec}')`));
await db.query(`update records set title='hacked' where id='${rec}'`);
await db.exec("reset role");
check("other org cannot modify records", (await db.query(`select title from records where id='${rec}'`)).rows[0].title === "A call");
await db.query(`update subscriptions set plan='starter' where org_id='${oa}'`);
await asUser(a);
check("upgrade raises the credit limit", !(await rejects(`select consume_credit('${oa}','test')`)));
console.log(failed ? `${failed} failed` : "all database checks passed");
process.exit(failed ? 1 : 0);
