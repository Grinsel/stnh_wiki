# Suppress and Destroy

- **Type:** Event
- **ID:** `preftl.2185`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2185](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2185)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Suppress and Destroy (text key `preftl.2185.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_burning_city` ([image](https://www.stnewhorizons.org/pictures/burning_city.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The instability caused by corrupt and ineffectual local leaders on \[Target.GetName\] has galvanized public support around the rebels' cause.

In the planet's major urban centers, \[Target.Owner.GetRulerName\] has ordered their troops to carry out a series of brutal, street-by-street incursions to weed out the resistance.

**Condition** (this text is used if):

- Has Situation Flag: Consolidation Nwo

## Description variant 2 of 2

The increasingly corrupt and ineffectual local leaders on \[Target.GetName\] have diminished popular support for the war. On both sides, military generals have been forced into anti-insurgency campaigns to quell civilian unrest.

**Condition** (this text is used if):

- Has Situation Flag: War Crimes Nwo

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Suppress Destroy Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Suppress Destroy Nwo
- **Target:**
  - +20 Add Planet Devastation
- **The owner:**
  - Set country flag *"society_insights"*

## Options (3)

1. Unfortunate.
2. Increase our logistical support.
3. Increase our logistical support.

## Option 1 of 3: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost

## Option 2 of 3: Increase our logistical support.

Button text key: `preftl.2185.a`

**Tooltip:** *Continued support will increase the chances of a successful outcome by a modest percentage.* (key `increase_aid_tt`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 200

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Rebels

### Effects

- Set Situation Flag: Aid Rebels 04
- **The owner:**
  - Huge Fixed Influence Cost: **yes**

## Option 3 of 3: Increase our logistical support.

Button text key: `preftl.2185.a`

**Tooltip:** *Continued support will increase the chances of a successful outcome by a modest percentage.* (key `increase_aid_tt`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 200

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Leader

### Effects

- Set Situation Flag: Aid Leader 04
- **The owner:**
  - Huge Fixed Influence Cost: **yes**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
