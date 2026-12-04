# A House Claims War Spoils

- **Type:** Event
- **ID:** `STH_klingon_houses.3054`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3054](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3054)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** A House Claims War Spoils (text key `STH_klingon_houses.3054.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

Warriors of \[great_house_spoils_claimant.GetName\] now stand before the High Council. Their blood was spilled in the Empire's name, their banners were carried into battle, and their captains claim that honour demands spoils.

To reward them would strengthen their loyalty and set an example for other Houses. To grant only public recognition would preserve Imperial stores while still acknowledging their deeds. To refuse them outright would remind every noble line that conquest serves the Chancellor first.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Has Active Tradition: Soldiers of the Empire
- Target "great house spoils claimant" exists
- **Target "great house spoils claimant":**
  - Country type is **Great House**
  - Country flag *"great_house_spoils_claimant"* is set

## Options (3)

1. Grant them material spoils.
2. Honour them before the Council.
3. Remind them victory belongs to the Empire.

## Option 1 of 3: Grant them material spoils.

Button text key: `STH_klingon_houses.3054.a`

### Requires

The option can only be picked if:

- Has Alloys: Amount: at least 500
- Has Energy Credits: Amount: at least 1000

### Effects

- Gain Alloys -500, Energy Credits -1000
- **Target "great house spoils claimant":**
  - Remove country flag *"great_house_spoils_claimant"*
  - Gain Alloys +500, Energy Credits +1000
  - Apply opinion modifier *"opinion_large_house_honour"* towards The root scope
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
    - +15 Add Loyalty

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 3: Honour them before the Council.

Button text key: `STH_klingon_houses.3054.b`

### Effects

- Gain Unity +150
- **Target "great house spoils claimant":**
  - Remove country flag *"great_house_spoils_claimant"*
  - Apply opinion modifier *"opinion_med_house_honour"* towards The root scope
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
    - +5 Add Loyalty

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1000`

## Option 3 of 3: Remind them victory belongs to the Empire.

Button text key: `STH_klingon_houses.3054.c`

### Effects

- Gain Unity +250
- **Target "great house spoils claimant":**
  - Remove country flag *"great_house_spoils_claimant"*
  - Apply opinion modifier *"opinion_med_house_dishonour"* towards The root scope
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
    - -15 Add Loyalty

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_klingon_houses.3051`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3051.md)
- depth 5: [A House Claims War Spoils](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3054.md) (`STH_klingon_houses.3054`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
