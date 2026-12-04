# The Treaty of Algeron

- **Type:** Event
- **ID:** `STH_tomed.32`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.32](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Treaty of Algeron (text key `STH_tomed.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cloaking_ship` ([image](https://www.stnewhorizons.org/pictures/cloaking_ship.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The Federation diplomats return to the meeting table, they agree to our terms and will implement a ban on all current and future research into Cloaking technology and abandon their current plans. However, as a compromise, they would like to see additional support and funds from Romulus to help recover the colony that was damaged during our attack.

## Description variant 2 of 4

The Federation diplomats return to the meeting table, they agree to our terms and will implement a ban on all current and future research into Cloaking technology and abandon their current plans. They state this is an act of good faith and a demonstration of their focus on peace.

## Description variant 3 of 4

The Federation diplomats return to the table with a new request. In order to establish peace, we need to undo the damage caused and as such we wish to receive reparations to help the damaged colony recover and repair the damaged caused in the attack.

## Description variant 4 of 4

The Federation diplomats return to the table their appearance is rigid, and their faces are tense.

They reject any proposal to ban cloaking and insist they will continue this line of research. Furthermore than are insisting that Romulus pays a form of reparation for the damage caused during the attack on their colony.

## Options (3)

1. Accept Conditions.
2. Reject Conditions.
3. Reject Conditions.

## Option 1 of 3: Accept Conditions.

Button text key: `STH_tomed.32.a`

### Effects

- **If the following is true:**
  - Country flag *"romulan_tomed_algeron_ufp_cloak_banned_reparations"* is set OR Country flag *"romulans_tomed_algeron_cloak_rejectcloak_reparations"* is set
- **Then do:**
  - Gain Alloys -250, Minerals -450, Food -250, Supplies -400
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.34](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **+50 priority**
- **+10 priority**
- **+60 priority**
- **+20 priority**
- **+5 priority**

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`)

## Option 2 of 3: Reject Conditions.

Button text key: `STH_tomed.32.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.37](https://www.stnewhorizons.org/ai/events/STH_tomed.37.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+10 priority**
- **+4 priority**
- **+20 priority**
- **+60 priority**

### Triggers events

- [Treaty Rejected](https://www.stnewhorizons.org/ai/events/STH_tomed.37.md) (`STH_tomed.37`)

## Option 3 of 3: Reject Conditions.

Button text key: `STH_tomed.32.b`

### Effects

- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Demilitarisation
  - Name: Romulan-Federation Tomed Incident
- ***Behind the scenes:***
  - **Target "united federation of planets":**
    - Trigger event [STH_tomed.33](https://www.stnewhorizons.org/ai/events/STH_tomed.33.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [War declared](https://www.stnewhorizons.org/ai/events/STH_tomed.33.md) (`STH_tomed.33`)

## Triggered By (1)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) (`STH_tomed.31`) - via option 1 "Accept ban, push for reparations.", option 2 "Accept cloaking ban.", option 3 "Reject ban, push for reparations.", option 4 "Push for reparations.", option 5 "Accept basic terms."

## Triggers (3)

Events this event fires:

- [War declared](https://www.stnewhorizons.org/ai/events/STH_tomed.33.md) (`STH_tomed.33`) - from option 3
- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`) - from option 1
- [Treaty Rejected](https://www.stnewhorizons.org/ai/events/STH_tomed.37.md) (`STH_tomed.37`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`)
- depth 13: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
