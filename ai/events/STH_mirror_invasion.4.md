# Refugee

- **Type:** Event
- **ID:** `STH_mirror_invasion.4`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.4](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Refugee (text key `STH_mirror_invasion.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.Leader.GetName\], it is vital that you hear me out! My name is \[mirror_universe_escapee.GetName\] and I have defected from the Klingon-Cardassian Alliance, a brutal state that exists on the Other Side.

The people from my universe have recently discovered the means to move entire ships into this universe. They're planning an invasion!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"mirror_universe_crisis_escapee_met"*

## Options (4)

1. The 'Other Side'?
2. Why would they invade?
3. This is nonsense!
4. We must investigate at once!

## Option 1 of 4: The 'Other Side'?

Button text key: `STH_mirror_invasion.4.a`

### Effects

- **Response text:** Yes, the universe that exists parallel to this one. Call it what you will, alternate, mirror... whatever. Just know that it exists and the threat posed is real. Scan my ship, you'll see its quantum signature doesn't align with anything else in this universe.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Why would they invade?

Button text key: `STH_mirror_invasion.4.b`

### Effects

- **Response text:** In recent years the Alliance has found itself encircled by enemies it cannot defeat. The Romulan Republic and the Ferengi Cooperative both prevent further expansion. The Emperor believes that only with the resources of the \[Root.GetName\] in this universe can the Alliance defeat these foes. Strategists in our universe have been observing yours for years. They believe you to be weak.
- *Dialog only - no gameplay effects*

## Option 3 of 4: This is nonsense!

Button text key: `STH_mirror_invasion.4.c`

### Effects

- **Response text:** If you believe that then there truly is no hope for you. I only beg of you to let me take my ship as far away from here as possible...

## Option 4 of 4: We must investigate at once!

Button text key: `STH_mirror_invasion.4.d`

### Effects

- **Response text:** You must send your fleet to the \[mirror_universe_portal_system_1.GetName\] system. If you can defeat the Alliance's vanguard there, you may be able to prevent the full invasion of this universe.

## Triggered By (1)

Events that fire this event:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.2.md) (`STH_mirror_invasion.2`) - via option 1 "Arrange for a meeting."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)
- depth 10: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.2.md) (`STH_mirror_invasion.2`)
- depth 11: [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.4.md) (`STH_mirror_invasion.4`) <- **this event**

## Flags set by this event

`mirror_universe_crisis_escapee_met`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
