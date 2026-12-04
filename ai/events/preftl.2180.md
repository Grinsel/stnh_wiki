# Fat and Happy

- **Type:** Event
- **ID:** `preftl.2180`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2180](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2180)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Fat and Happy (text key `preftl.2180.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_enlightenment_failure` ([image](https://www.stnewhorizons.org/pictures/enlightenment_failure.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As the civil conflict continues to rage on \[Target.GetName\], pro-unification forces are on the brink of victory.

However, far from the front lines, local governors are seizing every opportunity to enrich themselves. For now, criticism remains muted, but the corruption has not gone unnoticed by the local population.

**Condition** (this text is used if):

- Has Situation Flag: Consolidation Nwo

## Description variant 2 of 2

On \[Target.GetName\], the war between pro-unification and rebel forces has slowed to a murderous grind. With front lines entrenched, local warlords on both sides are enriching themselves by means of graft and corruption. How this will affect the course of the conflict remains to be seen.

**Condition** (this text is used if):

- Has Situation Flag: War Crimes Nwo

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Fat And Happy Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Fat And Happy Nwo
- **Target:**
  - +20 Add Planet Devastation
- **The owner:**
  - Set country flag *"society_insights"*

## Options (3)

1. Understood.
2. Foment public dissent.
3. Have our agents legitimize the regime.

## Option 1 of 3: Understood.

Button text key: `UNDERSTOOD`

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

## Option 2 of 3: Foment public dissent.

Button text key: `preftl.2180.a`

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

- Set Situation Flag: Aid Rebels 03
- **The owner:**
  - Huge Fixed Influence Cost: **yes**

## Option 3 of 3: Have our agents legitimize the regime.

Button text key: `preftl.2180.b`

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

- Set Situation Flag: Aid Leader 03
- **The owner:**
  - Huge Fixed Influence Cost: **yes**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
