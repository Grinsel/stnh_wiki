# Federation Repeals the Treaty of Algeron

- **Type:** Event
- **ID:** `STH_policy.67`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.67](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Federation Repeals the Treaty of Algeron (text key `STH_policy.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

The United Federation of Planets has formally repealed the cloaking restrictions imposed by the Treaty of Algeron. Starfleet is no longer bound by the settlement that helped preserve the balance along the Neutral Zone, and the Senate is already demanding a firm response to this act of defiance.

We may answer this insult with fury, hold our hand for the moment while keeping reprisals ready, or settle the matter immediately by force.

## Options (3)

1. This betrayal will not be forgotten.
2. Do nothing... for now.
3. Ready the Warbirds.

## Option 1 of 3: This betrayal will not be forgotten.

Button text key: `STH_policy.67.a`

### Effects

- Apply opinion modifier *"opinion_outraged"* towards The source
- **Add Trust:**
  - `amount = -75`
  - Who: From
- Set country flag *"country_betrayed"* (3600 days)
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: From
  - `days = 3600`
- **The source:**
  - **Add Trust:**
    - `amount = -75`
    - Who: Root
  - Set country flag *"country_betrayer"* (3600 days)
  - Trigger event [STH_policy.68](https://www.stnewhorizons.org/ai/events/STH_policy.68.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`
- **+10 priority**

### Triggers events

- [Romulan Condemnation](https://www.stnewhorizons.org/ai/events/STH_policy.68.md) (`STH_policy.68`)

### Flags set

`country_betrayed`, `country_betrayer`

## Option 2 of 3: Do nothing... for now.

Button text key: `STH_policy.67.b`

### Effects

- Set country flag *"country_betrayed"* (3600 days)
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: From
  - `days = 3600`
- **The source:**
  - Set country flag *"country_betrayer"* (3600 days)
  - Trigger event [STH_policy.69](https://www.stnewhorizons.org/ai/events/STH_policy.69.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Romulan Watchfulness](https://www.stnewhorizons.org/ai/events/STH_policy.69.md) (`STH_policy.69`)

### Flags set

`country_betrayed`, `country_betrayer`

## Option 3 of 3: Ready the Warbirds.

Button text key: `STH_policy.67.c`

### Shows if

The option is only shown if:

- **Can Declare War:**
  - **Target:** from
  - Attacker War Goal: Wg Revenge

### Effects

- Apply opinion modifier *"opinion_outraged"* towards The source
- **Add Trust:**
  - `amount = -75`
  - Who: From
- Set country flag *"country_betrayed"* (3600 days)
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: From
  - `days = 3600`
- **The source:**
  - **Add Trust:**
    - `amount = -75`
    - Who: Root
  - Set country flag *"country_betrayer"* (3600 days)
  - Trigger event [STH_policy.70](https://www.stnewhorizons.org/ai/events/STH_policy.70.md) after 1 days
- **Declare War:**
  - **Target:** from
  - Name: Treaty Of Algeron Crisis
  - Attacker War Goal: Wg Revenge

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **+2 priority**
- **+2 priority**

### Triggers events

- [Romulan Declaration of War](https://www.stnewhorizons.org/ai/events/STH_policy.70.md) (`STH_policy.70`)

### Flags set

`country_betrayed`, `country_betrayer`

## Triggered By (1)

Events that fire this event:

- [Repeal the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.66.md) (`STH_policy.66`) - via option 1 "Repeal the treaty restrictions."

## Triggers (3)

Events this event fires:

- [Romulan Condemnation](https://www.stnewhorizons.org/ai/events/STH_policy.68.md) (`STH_policy.68`) - from option 1
- [Romulan Watchfulness](https://www.stnewhorizons.org/ai/events/STH_policy.69.md) (`STH_policy.69`) - from option 2
- [Romulan Declaration of War](https://www.stnewhorizons.org/ai/events/STH_policy.70.md) (`STH_policy.70`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [Repeal the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.66.md) (`STH_policy.66`)
- depth 11: [Federation Repeals the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.67.md) (`STH_policy.67`) <- **this event**

## Flags set by this event

`country_betrayed`, `country_betrayer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
