# The Treaty of Algeron

- **Type:** Event
- **ID:** `STH_tomed.34`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.34](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Treaty of Algeron (text key `STH_tomed.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The Romulans return to the negotiating table and declare that the Romulan Star Empire will sign the Treaty of Algeron and as long as we abandon our plans to develop cloaking technology they will provide aid to our damaged colony.

## Description variant 2 of 4

The Romulans return to the negotiating table and declare that the Romulan Star Empire will sign the Treaty of Algeron and put an end to our research into Cloaking Technology.

## Description variant 3 of 4

The Romulans return to the negotiating table and declare that the Romulan Star Empire will sign the Treaty of Algeron and despite our refusal to put a ban on cloaking and insistence on receiving reparations, they are still willing to sign the treaty.

## Description variant 4 of 4

The Federation diplomats return to the table their appearance is rigid, and their faces are tense.

They reject any proposal to ban cloaking and insist they will continue this line of research. Furthermore than are insisting that Romulus pays a form of reparation for the damage caused during the attack on their colony.

## Options (4)

1. Establish a neutral zone.
2. Sign Treaty.
3. Sign Treaty.
4. Sign Treaty.

## Option 1 of 4: Establish a neutral zone.

Button text key: `STH_tomed.34.a`

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Is player-controlled
- **For any country where:**
  - Country flag *"romulan_star_empire"* is set
  - Is AI-controlled

### Effects

- **Set Truce:**
  - **Target:** event_target:romulan_star_empire
  - Type: War
- **Target "romulan star empire":**
  - Remember this as target *"event_target:borderCountry3"*
- Set global flag *"tomed_incident"* (60 days)
- Trigger event [theFederation.151](https://www.stnewhorizons.org/ai/events/theFederation.151.md) after 3 days

### Triggers events

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)

### Flags set

`tomed_incident`

## Option 2 of 4: Sign Treaty.

Button text key: `STH_tomed.34.b`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_cloak_banned"* is set
- **Not:** Country flag *"federation_tomed_algeron_reparations"* is set

### Effects

- Trigger event [STH_tomed.35](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) after 3 days
- **Set Truce:**
  - **Target:** event_target:romulan_star_empire
  - Type: War
- Apply opinion modifier *"opinion_treaty_of_algeron"* towards Target "romulan star empire"
- **Target "romulan star empire":**
  - Apply opinion modifier *"opinion_treaty_of_algeron"* towards Target "united federation of planets"
  - Trigger event [STH_tomed.35](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) after 3 days

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) (`STH_tomed.35`)

## Option 3 of 4: Sign Treaty.

Button text key: `STH_tomed.34.c`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_cloak_banned"* is set
- Country flag *"federation_tomed_algeron_reparations"* is set

### Effects

- Gain Alloys +250, Minerals +450, Food +250, Supplies +400
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- Trigger event [STH_tomed.35](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) after 3 days
- **Set Truce:**
  - **Target:** event_target:romulan_star_empire
  - Type: War
- Apply opinion modifier *"opinion_treaty_of_algeron"* towards Target "romulan star empire"
- **Target "romulan star empire":**
  - Apply opinion modifier *"opinion_treaty_of_algeron"* towards Target "united federation of planets"
  - Trigger event [STH_tomed.35](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) after 3 days

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) (`STH_tomed.35`)

## Option 4 of 4: Sign Treaty.

Button text key: `STH_tomed.34.d`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_cloak_rejectcloak_reparations"* is set

### Effects

- Gain Alloys +250, Minerals +450, Food +250, Supplies +400
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- **Enable special project:**
  - Name: Provide Planetary Aid
  - Location: Event Target:Tomed Incident Planet2
- Trigger event [STH_tomed.35](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) after 3 days
- Set country flag *"federation_algeron_no"*
- **Give Technology:**
  - Tech: Early Masking Technology
  - Message: **yes**
- **Set Truce:**
  - **Target:** event_target:romulan_star_empire
  - Type: War
- Apply opinion modifier *"opinion_treaty_of_algeron"* towards Target "romulan star empire"
- **Target "romulan star empire":**
  - Apply opinion modifier *"opinion_treaty_of_algeron"* towards Target "united federation of planets"
  - Trigger event [STH_tomed.35](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) after 3 days

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) (`STH_tomed.35`)

### Flags set

`federation_algeron_no`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Every Relation:**
  - Trigger event [STH_tomed.36](https://www.stnewhorizons.org/ai/events/STH_tomed.36.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`) - via option 1 "Accept Conditions."

## Triggers (3)

Events this event fires:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.35.md) (`STH_tomed.35`) - from option 2, option 3, option 4
- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.36.md) (`STH_tomed.36`) - from the event's own effects (not a specific option)
- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`) <- **this event**

## Flags set by this event

`federation_algeron_no`, `tomed_incident`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
