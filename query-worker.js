"use strict";
importScripts("sqlite.js");
self.onmessage = async ({data}) => {
  let db;
  try {
    const sql = String(data.sql).trim();
    if (sql.length > 16000 || !/^(select|with)\b/i.test(sql)) {
      throw new Error("Enter one SELECT statement. You can begin with WITH to use a common table expression.");
    }
    const SQL = await initSqlJs({locateFile: name => new URL(name, self.location.href).href});
    db = new SQL.Database();
    db.run("CREATE TABLE counties (county TEXT, county_code TEXT PRIMARY KEY, population_2025 INTEGER, population_2019_rural INTEGER, rural_population_2025_est INTEGER, land_km2 REAL, gcp_2024_ksh_million REAL, class_c_total_km REAL, class_c_paved_km REAL, mapped_paved_km REAL)");
    const fields = ["county","county_code","population_2025","population_2019_rural","rural_population_2025_est","land_km2","gcp_2024_ksh_million","class_c_total_km","class_c_paved_km","mapped_paved_km"];
    const insert = db.prepare("INSERT INTO counties VALUES (?,?,?,?,?,?,?,?,?,?)");
    try {
      for (const row of data.rows) insert.run(fields.map(k => row[k]));
    } finally { insert.free(); }
    db.run("PRAGMA query_only = ON");
    const iterator = db.iterateStatements(sql);
    let result;
    for (const statement of iterator) {
      if (result) throw new Error("Run one query at a time.");
      const columns = statement.getColumnNames();
      if (!columns.length) throw new Error("Choose a query that returns columns.");
      const values = [];
      let size = 0, truncated = false;
      while (statement.step()) {
        if (values.length === 2000) { truncated = true; break; }
        const row = statement.get().map(v => v instanceof Uint8Array ? "[binary value]" : v);
        size += row.reduce((n, v) => n + String(v ?? "").length, 0);
        if (size > 2000000) throw new Error("Result exceeds 2 MB. Select fewer columns or rows.");
        values.push(row);
      }
      result = {columns, values, truncated};
    }
    if (!result) throw new Error("Enter a SELECT query.");
    self.postMessage(result);
  } catch (err) {
    self.postMessage({error: String(err.message || err).slice(0,350)});
  } finally {
    if (db) db.close();
  }
};
