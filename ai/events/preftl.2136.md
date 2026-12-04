# Thriving Union

- **Type:** Event
- **ID:** `preftl.2136`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2136](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2136)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Thriving Union (text key `preftl.2136.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_animal_wildlife` ([image](https://www.stnewhorizons.org/pictures/animal_wildlife.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The growth of the nodal consciousness on \[Target.GetName\] has stabilized. It is clear now that the Singularity will not be achieved on this world.

However, rapid technological change has elevated \[Target.GetName\] to full FTL status. Government agents wasted no time in seizing the system and dismantling our Observation Post.

**Condition** (this text is used if):

- **Target -> The owner:**
  - Has Pre Ftl Age: Early Space Age

## Description variant 2 of 2

The growth of the nodal consciousness on \[Target.GetName\] has stabilized, and advances in technology and social life have slowed from their formerly breakneck pace.

It is clear now that the Singularity will not be achieved on this world - instead, a fully interconnected society has developed, and one that enjoys widespread health and other material benefits.

**Condition** (this text is used if):

- **Target -> The owner:**
  - **Not:** Has Pre Ftl Age: Early Space Age

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Thriving Union

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Thriving Union
- **Target -> The owner:**
  - Remember this as target *"thriving_preftls"*
- **If the following is true:**
  - **Target -> The owner:**
    - **Not:** Has Pre Ftl Age: Early Space Age
- **Then do:**
  - **Target -> The owner:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - +2000 Add Situation Progress
- **Otherwise:**
  - **Target -> The owner:**
    - **The root scope -> Target -> The owner:**
      - Stnh Achieve Ftl Effect: **yes**
    - **The star system:**
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "thriving preftls"
          - **If the following is true:**
            - Has Starbase Size: Outpost
          - **Then do:**
            - Set starbase size: **Starbase (Level I)**
            - **Set starbase module:**
              - +1 Slot
              - Module: Shipyard
            - **Set starbase module:**
              - +2 Slot
              - Module: Shipyard
          - **Otherwise, if:**
            - **Not:** Has Starbase Module: Shipyard
          - **Then do:**
            - **Set starbase module:**
              - +1 Slot
              - Module: Shipyard
            - **Set starbase module:**
              - +2 Slot
              - Module: Shipyard
      - **Otherwise:**
        - **Create Starbase:**
          - Size: Starbase (Level I)
          - Module: Shipyard
          - Module: Shipyard
          - Owner: Event Target:Thriving Preftls
      - **Every Fleet In System:**
        - **Where:**
          - **The owner:**
            - **Not:** Is the same as Target "thriving preftls"
          - Is Mobile: **yes**
        - Set Mia: Mia Return Home
      - **Add Claims:**
        - Who: Root.Owner
        - +1 Num Of Claims
        - Show Notification: **no**
- **Target -> Observation Outpost:**
  - Dismantle: **yes**
- **Target:**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Exponential Growth"**
  - Remove modifier **"Austerity Plan"**
  - Remove modifier **"Research Boom"**
  - **The owner:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - +2000 Add Situation Progress
  - **Observation Outpost:**
    - Set Event Locked: **no**
- **The owner:**
  - Set country flag *"engineering_insights"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

This button text is used if:

- **Target -> The owner:**
  - Is a primitive civilization

Button text: Fascinating. (key `FASCINATING`)

**Tooltip:** *The civilization on \[Target.GetName\] has advanced to a new level of technological and social progress.* (key `thriving_union_tt`)

### Effects

- **The owner:**
  - **Add Observation Insight Effect:**
    - +1 VALUE
    - OUTPOST: Root.Target.Observation Outpost
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This
- **The owner:**
  - Remove country flag *"had_observation_situation"*
  - Set country flag *"had_observation_situation"* (7200 days)
- **Target:**
  - Remove planet flag *"has_on_going_observation_situation"*

## Flags set by this event

`engineering_insights`, `had_observation_situation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
