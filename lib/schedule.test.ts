import assert from "node:assert/strict";
import { test } from "node:test";
import {
  timeInSaoPaulo,
  addMonths,
  availableTimes,
  dateInSaoPaulo,
  isBookableDate,
  isValidDate,
  monthDays,
  toInstant,
  weekdayOf,
} from "./schedule";

const hours = { opensAt: 9 * 60, closesAt: 12 * 60 };
const past = new Date("2024-01-01T00:00:00Z");

test("gera horários de 45 em 45 minutos que cabem no expediente", () => {
  assert.deepEqual(
    availableTimes({ date: "2024-02-06", hours, booked: [], now: past }),
    ["09:00", "09:45", "10:30", "11:15"],
  );
});

test("não há horários em dia fechado", () => {
  assert.deepEqual(
    availableTimes({ date: "2024-02-05", hours: null, booked: [], now: past }),
    [],
  );
});

test("remove horários reservados, inclusive os que se sobrepõem", () => {
  const date = "2024-02-06";
  assert.deepEqual(
    availableTimes({
      date,
      hours,
      booked: [toInstant(date, "09:45")],
      now: past,
    }),
    ["09:00", "10:30", "11:15"],
  );
  assert.deepEqual(
    availableTimes({
      date,
      hours,
      booked: [toInstant(date, "10:00")],
      now: past,
    }),
    ["09:00", "11:15"],
  );
});

test("remove horários que já passaram", () => {
  assert.deepEqual(
    availableTimes({
      date: "2024-02-06",
      hours,
      booked: [],
      now: new Date("2024-02-06T13:30:00Z"), // 10:30 em São Paulo
    }),
    ["11:15"],
  );
});

test("usa o dia de São Paulo, não o de UTC", () => {
  assert.equal(dateInSaoPaulo(new Date("2024-02-07T02:59:00Z")), "2024-02-06");
  assert.equal(dateInSaoPaulo(new Date("2024-02-07T03:00:00Z")), "2024-02-07");
});

test("valida datas e a janela de reserva", () => {
  assert.equal(isValidDate("2024-02-30"), false);
  assert.equal(isValidDate("06/02/2024"), false);
  assert.equal(isBookableDate("2024-02-06", "2024-02-06"), true);
  assert.equal(isBookableDate("2024-02-05", "2024-02-06"), false);
  assert.equal(isBookableDate("2024-04-07", "2024-02-06"), false);
});

test("monta o calendário do mês", () => {
  const days = monthDays("2024-02");
  assert.equal(days[0], "2024-01-28");
  assert.equal(days.at(-1), "2024-03-02");
  assert.equal(weekdayOf(days[0]), 0);
  assert.equal(monthDays("2026-02").length, 28);
  assert.equal(addMonths("2024-12", 1), "2025-01");
  assert.equal(addMonths("2024-01", -1), "2023-12");
});

test("converte o instante de volta para data e hora de São Paulo", () => {
  const instant = toInstant("2027-01-31", "21:45");
  assert.equal(instant.toISOString(), "2027-02-01T00:45:00.000Z");
  assert.equal(dateInSaoPaulo(instant), "2027-01-31");
  assert.equal(timeInSaoPaulo(instant), "21:45");
});
