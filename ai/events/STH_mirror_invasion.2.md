# Unusual Radiation Surge

- **Type:** Event
- **ID:** `STH_mirror_invasion.2`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.2](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Unusual Radiation Surge (text key `STH_mirror_invasion.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse2` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis2.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The surge in zeta radiation detected from the \[mirror_universe_portal_system_1.GetName\] black hole has yet to be investigated, but recently complications have emerged when a vessel containing a single occupant was intercepted on a course for \[Root.Capital.GetName\].

The occupant, a \[Root.GetSpeciesName\] named \[mirror_universe_escapee.GetName\] claims to have crossed over from a 'mirror' universe via the \[mirror_universe_portal_system_1.GetName\]. Further, \[mirror_universe_escapee.GetSheHe\] claims to have information vital to the security of the \[Root.GetName\].

## Description variant 2 of 4

The surge in zeta radiation detected from the \[mirror_universe_portal_system_1.GetName\] plasma storms has yet to be investigated, but recently complications have emerged when a vessel containing a single occupant was intercepted on a course for \[Root.Capital.GetName\].

The occupant, a \[Root.GetSpeciesName\] named \[mirror_universe_escapee.GetName\] claims to have crossed over from a 'mirror' universe via the \[mirror_universe_portal_system_1.GetName\]. Further, \[mirror_universe_escapee.GetSheHe\] claims to have information vital to the security of the \[Root.GetName\].

## Description variant 3 of 4

The surge in zeta radiation detected from the \[mirror_universe_portal_system_1.GetName\] plasma storms has yet to be investigated, but recently complications have emerged when a vessel containing a single occupant was intercepted on a course for \[Root.Capital.GetName\].

The occupant, a \[Root.GetSpeciesName\] named \[mirror_universe_escapee.GetName\] claims to have crossed over from a 'mirror' universe via the \[mirror_universe_portal_system_1.GetName\]. Further, \[mirror_universe_escapee.GetSheHe\] claims to have information vital to the security of the \[Root.GetName\].

## Description variant 4 of 4

The surge in zeta radiation detected from the \[mirror_universe_portal_system_1.GetName\] interphasic rift has yet to be investigated, but recently complications have emerged when a vessel containing a single occupant was intercepted on a course for \[Root.Capital.GetName\].

The occupant, a \[Root.GetSpeciesName\] named \[mirror_universe_escapee.GetName\] claims to have crossed over from a 'mirror' universe via the \[mirror_universe_portal_system_1.GetName\]. Further, \[mirror_universe_escapee.GetSheHe\] claims to have information vital to the security of the \[Root.GetName\].

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Not:** Country flag *"mirror_universe_crisis_first_portal_seen"* is set
- **Not:** Country flag *"mirror_universe_crisis_escapee_met"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create Saved Leader:**
  - Key: Mirror Universe Escapee
  - Name:
  - Class: Scientist
  - Species: Root.Species
  - Creator: Root
  - **Effect:**
    - Remember this globally as target *"mirror_universe_escapee"*
- **If the following is true:**
  - Is United Or UFP Earth: **yes**
- **Then do:**
  - **Target "mirror universe escapee":**
    - Set leader flag *"mirror_starfleet_on_loan"*

## Options (2)

1. Arrange for a meeting.
2. We do not have time for this nonsense.

## Option 1 of 2: Arrange for a meeting.

Button text key: `STH_mirror_invasion.2.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"klingon_empire"* is set
  - **Then do:**
    - Trigger event [STH_mirror_invasion.4](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.4.md)
  - **Otherwise, if:**
    - Is Cardassia Story Empire: **yes**
  - **Then do:**
    - Trigger event [STH_mirror_invasion.5](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.5.md)
  - **Otherwise, if:**
    - Is United Or UFP Earth: **yes**
  - **Then do:**
    - Trigger event [STH_mirror_invasion.3](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.3.md)
  - **Otherwise:**
    - Trigger event [STH_mirror_invasion.6](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.6.md)

### Triggers events

- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.3.md) (`STH_mirror_invasion.3`)
- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.4.md) (`STH_mirror_invasion.4`)
- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.5.md) (`STH_mirror_invasion.5`)
- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.6.md) (`STH_mirror_invasion.6`)

## Option 2 of 2: We do not have time for this nonsense.

Button text key: `STH_mirror_invasion.2.b`

## Triggered By (5)

Events that fire this event:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`) - via option 1 "Understood."
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1003.md) (`STH_mirror_invasion.1003`) - via option 1 "Understood."

## Triggers (4)

Events this event fires:

- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.3.md) (`STH_mirror_invasion.3`) - from option 1
- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.4.md) (`STH_mirror_invasion.4`) - from option 1
- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.5.md) (`STH_mirror_invasion.5`) - from option 1
- [Refugee](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.6.md) (`STH_mirror_invasion.6`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.2.md) (`STH_mirror_invasion.2`) <- **this event**

## Flags set by this event

`mirror_starfleet_on_loan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
