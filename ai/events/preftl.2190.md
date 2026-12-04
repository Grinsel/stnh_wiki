# Power Plays

- **Type:** Event
- **ID:** `preftl.2190`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2190](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2190)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Power Plays (text key `preftl.2190.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_galactic_empire` ([image](https://www.stnewhorizons.org/pictures/galactic_empire.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Across \[Target.GetName\] rebel forces are in retreat, and \[Target.Owner.GetRulerName\] reigns supreme.

However, even as a new world order is taking shape, fractures have begun to appear; high-ranking officials pit themselves against victorious generals, and profit-hungry courtiers stalk the halls of power.

\[Target.Owner.GetRulerName\] is about to be tested on a whole new battlefield.

**Condition** (this text is used if):

- Has Situation Flag: Fat And Happy Nwo

## Description variant 2 of 2

Given the failure of any one group to seize control of \[Target.GetName\], the planet has descended into chaos. Local warlords vie for power, and increasingly radical social movements spring up overnight. As the planet continues through the greatest upheaval in its history, peace remains a distant dream.

**Condition** (this text is used if):

- Has Situation Flag: Suppress Destroy Nwo

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Power Plays Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Power Plays Nwo
- **Target:**
  - +20 Add Planet Devastation
- **The owner:**
  - Set country flag *"society_insights"*

## Options (3)

1. Understood.
2. Begin arming the rebel forces.
3. Begin arming the pro-unification forces.

## Option 1 of 3: Understood.

Button text key: `UNDERSTOOD`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost

## Option 2 of 3: Begin arming the rebel forces.

Button text key: `preftl.2190.a`

**Tooltip:** *Providing advanced weaponry will increase the chances of a successful outcome by a significant percentage.* (key `arm_them_tt`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1000

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Rebels

### Effects

- Set Situation Flag: Aid Rebels 05
- **The owner:**
  - Huge Fixed Energy Cost: **yes**

## Option 3 of 3: Begin arming the pro-unification forces.

Button text key: `preftl.2195.a`

**Tooltip:** *Providing advanced weaponry will increase the chances of a successful outcome by a significant percentage.* (key `arm_them_tt`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1000

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Leader

### Effects

- Set Situation Flag: Aid Leader 05
- **The owner:**
  - Huge Fixed Energy Cost: **yes**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
