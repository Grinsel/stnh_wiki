# The Mycelial Network

- **Type:** Event
- **ID:** `STH_federation_story.804`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.804](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.804)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Mycelial Network (text key `STH_federation_story.804.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:spore_drive_ship_tardigrade`
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

After hours searching the \[From.Fleet.GetName\], the away team have identified the source of the catastrophe. Logs show that the \[From.Fleet.GetName\] hit a Hawking radiation firewall when exiting the mycelial plane, causing the drive to spin out and cause extreme helical torsion.

It should be possible to account for similar situations in future on the \[spore_drive_ship_no_tardigrade.GetName\] with alterations to the ship's sensor suite.

More interesting however, is the discovery onboard the \[From.Fleet.GetName\] of an alien creature similar in appearance to a giant tardigrade. The creature survived the incident, and appears to be an integral component in the ship's Spore Drive assembly, providing navigational data when hooked up to a custom build apparatus.

Why this creature was not reported to Starfleet is unknown, however it has since been relocated to the \[spore_drive_ship_no_tardigrade.GetName\] to provide a similar function.

**Condition** (this text is used if):

- Target "spore drive ship no tardigrade" exists

## Description variant 2 of 2

After hours searching the \[From.Fleet.GetName\], the away team have identified the source of the catastrophe. Logs show that the \[From.Fleet.GetName\] hit a Hawking radiation firewall when exiting the mycelial plane, causing the drive to spin out and cause extreme helical torsion.

It should be possible to account for similar situations in future on the mothballed USS Crossfield with alterations to the ship's sensor suite, though the vessel would require extensive repairs to be operational.

More interesting however, is the discovery onboard the \[From.Fleet.GetName\] of an alien creature similar in appearance to a giant tardigrade. The creature survived the incident, and appears to be an integral component in the ship's Spore Drive assembly, providing navigational data when hooked up to a custom build apparatus.

Why this creature was not reported to Starfleet is unknown, however it can be relocated to the USS Crossfield to provide a similar function.

**Condition** (this text is used if):

- **Not:** Target "spore drive ship no tardigrade" exists

## Options (3)

1. Utilise the tardigrade aboard the \[spore_drive_ship_no_tardigrade.GetName\].
2. Refit the USS Crossfield.
3. Abandon the project.

## Option 1 of 3: Utilise the tardigrade aboard the \[spore_drive_ship_no_tardigrade.GetName\].

Button text key: `STH_federation_story.804.a`

### Requires

The option can only be picked if:

- Target "spore drive ship no tardigrade" exists

### Shows if

The option is only shown if:

- Target "spore drive ship no tardigrade" exists

### Effects

- **Small Scaling Research Reward:**
  - Research Type: Engineering Research
- **Small Scaling Research Reward:**
  - Research Type: Society Research
- **Small Scaling Research Reward:**
  - Research Type: Physics Research
- **Target "spore drive ship tardigrade":**
  - Destroy Ship: This
- **Target "spore drive ship no tardigrade":**
  - Apply modifier **"Spore Drive Navigator"** for -1 days
  - Set ship flag *"sh_spore_drive_navigator_tested"*
  - Remove ship flag *"spore_drive_ship_no_tardigrade"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"spore_drive_ship_no_tardigrade"* is set
  - Remove ship flag *"spore_drive_ship_no_tardigrade"*
  - Set ship flag *"spore_drive_ship_no_tardigrade"*
  - Set ship flag *"hero_ship"*

### Flags set

`hero_ship`, `sh_spore_drive_navigator_tested`, `spore_drive_ship_no_tardigrade`

## Option 2 of 3: Refit the USS Crossfield.

Button text key: `STH_federation_story.804.b`

### Requires

The option can only be picked if:

- **Not:** Target "spore drive ship no tardigrade" exists
- Has Minerals: Amount: at least 500

### Shows if

The option is only shown if:

- **Not:** Target "spore drive ship no tardigrade" exists

### Effects

- Large Fixed Minerals Cost: **yes**
- **Small Scaling Research Reward:**
  - Research Type: Engineering Research
- **Small Scaling Research Reward:**
  - Research Type: Society Research
- **Small Scaling Research Reward:**
  - Research Type: Physics Research
- **Target "spore drive ship tardigrade":**
  - Destroy Ship: This
- **Create a new fleet:**
  - Name: NAME Crossfield
  - **Settings:**
    - Can Change Composition: **no**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: NAME Crossfield
      - Design: Crossfield
      - Graphical Culture: In Federation
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"USS_crossfield"*
        - Set ship flag *"sh_spore_drive_navigator_tested"*
        - Apply modifier **"Hero Vessel"** for -1 days
        - Set Ship Registry: **no**
        - Apply modifier **"Spore Drive Navigator"** for -1 days
    - **Set Location:**
      - **Target:** root.capital_scope
      - +5 Distance
      - +0 Angle

### Flags set

`sh_spore_drive_navigator_tested`, `USS_crossfield`

## Option 3 of 3: Abandon the project.

Button text key: `STH_federation_story.804.c`

### Requires

The option can only be picked if:

- **Not:** Target "spore drive ship no tardigrade" exists

### Shows if

The option is only shown if:

- **Not:** Target "spore drive ship no tardigrade" exists

### Effects

- Large Fixed Minerals Cost: **yes**
- **Small Scaling Research Reward:**
  - Research Type: Engineering Research
- **Small Scaling Research Reward:**
  - Research Type: Society Research
- **Small Scaling Research Reward:**
  - Research Type: Physics Research
- **Target "spore drive ship tardigrade":**
  - Destroy Ship: This

## After Effects

Executed after the player has picked an option (whichever it is):

- Clear Global Event Target: Spore Drive Ship No Tardigrade
- Clear Global Event Target: Spore Drive Ship Tardigrade
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_control.1](https://www.stnewhorizons.org/ai/events/STH_control.1.md) after 400 days (random delay up to 60 days)

## Triggered By (1)

Events that fire this event:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`) - via option 1 "Send the away team."

## Triggers (1)

Events this event fires:

- [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`)
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`)
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md)
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`) <- **this event**
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`)

## Flags set by this event

`hero_ship`, `sh_spore_drive_navigator_tested`, `spore_drive_ship_no_tardigrade`, `USS_crossfield`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
