# A House Presses Its Claim

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.180`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.180](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.180)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** A House Presses Its Claim (text key `STH_klingon_mechanics_new.180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

The \[From.GetName\] has arrived at the Council with demands wrapped in ritual courtesy and sharpened by threat. They claim their warriors have been overlooked, their bloodline insulted, and their rightful influence denied.

No blade has been drawn, but every warrior in the chamber can feel where this road leads if the Chancellor gives no answer.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**
- Is player-controlled
- The source exists
- **The source:**
  - Is Disloyal Great House Country: **yes**

## Options (3)

1. Grant them honours and concessions.
2. Remind them who rules the Empire.
3. Give them enemies worthy of their anger.

## Option 1 of 3: Grant them honours and concessions.

Button text key: `STH_klingon_mechanics_new.180.a`

**Tooltip:** *Pay influence and unity to satisfy the House. This improves loyalty, lowers House disloyalty, and briefly suppresses feuding.* (key `STH_klingon_mechanics_new.180.a.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 150
- Has Unity: Amount: at least 250

### Effects

- Gain Influence -150, Unity -250
- **The source:**
  - Apply modifier **"Demand Appeased"** for 1080 days
  - Sth Klingon House Grant Imperial Favour Effect: **yes**
  - Set variable *"houseDisloyalty"* = -100
  - Set country flag *"klingon_forced_peace"* (720 days)

### Flags set

`klingon_forced_peace`

## Option 2 of 3: Remind them who rules the Empire.

Button text key: `STH_klingon_mechanics_new.180.b`

**Tooltip:** *Reject the demand through intimidation. This risks greater disloyalty, but keeps imperial resources in your hands.* (key `STH_klingon_mechanics_new.180.b.tooltip`)

### Effects

- **The source:**
  - **If the following is true:**
    - Country flag *"sth_klingon_house_imperial_favour"* is set
  - **Then do:**
    - Sth Klingon House Spend Imperial Favour Effect: **yes**
  - Apply modifier **"Intimidated by the Chancellor"** for 720 days
  - Set variable *"houseDisloyalty"* = 150
  - Set country flag *"house_recent_relationship_change"* (360 days)

### Flags set

`house_recent_relationship_change`

## Option 3 of 3: Give them enemies worthy of their anger.

Button text key: `STH_klingon_mechanics_new.180.c`

**Tooltip:** *Redirect their ambition outward. The House gains a campaign bonus, becomes slightly more loyal, and is briefly discouraged from internal feuding.* (key `STH_klingon_mechanics_new.180.c.tooltip`)

### Effects

- **The source:**
  - Apply modifier **"External Campaign"** for 1080 days
  - Set variable *"houseDisloyalty"* = -50
  - Set country flag *"klingon_forced_peace"* (720 days)

### Flags set

`klingon_forced_peace`

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics_new.178`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.178.md)
- depth 1: [A House Offers Its Strength](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.179.md) (`STH_klingon_mechanics_new.179`)
- depth 1: [A House Presses Its Claim](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.180.md) (`STH_klingon_mechanics_new.180`) <- **this event**

## Flags set by this event

`house_recent_relationship_change`, `klingon_forced_peace`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
