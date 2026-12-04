# Restored Faith

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.17`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.17](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Restored Faith (text key `STH_MirrorUniverse_event.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_escape_base` ([image](https://www.stnewhorizons.org/pictures/defiant_escape_base.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Target "terran empire":**
  - **Not:** Country flag *"defiant_project_2_failed"* is set
- Having no way to retreat - and not intending to, anyway - the Captain and his strike team have engaged in brutal and desperate fight with the \[tholian_assembly.GetSpeciesName\] defenders. The \[tholian_assembly.GetSpeciesNamePlural\] aboard the ship and facility where the ship was being held were no match for the \[Root.Owner.GetName\] forces that boarded the starship and liberated her from the \[tholian_assembly.GetSpeciesNamePlural\]. The futuristic weapons on the USS Defiant have made quick work of destroying the station where it was being held. Hopefully, they will soon make quick work of the Rebels, and the \[Root.Owner.GetName\] will soon be able to crush the Rebellion once and for all. The Captain has assumed command of the Defiant and has been ordered to take the ship back to Earth, with the hope that the weapons and technology aboard the ship will help the \[Root.Owner.GetName\] win the war. But several of the crew think they should take the Defiant to \[coalition_of_hope.Capital.GetName\] and wipe out the Rebellion's base and its fleet there.

## Description variant 2 of 2

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Target "terran empire":**
  - Country flag *"defiant_project_2_failed"* is set
- Having no way to retreat - and not intending to, anyway - the Captain and his strike team have engaged in brutal and desperate fight with the \[tholian_assembly.GetSpeciesName\] defenders. However, the \[tholian_assembly.GetSpeciesNamePlural\] aboard the ship and facility where the ship was being held were too powerful for the \[Root.Owner.GetName\] forces that boarded the starship and failed to liberate her from the \[tholian_assembly.GetSpeciesNamePlural\]. Aware of their defeat, the Captain triggered the self-destruct aboard the USS Defiant destroying the Tholian base in the process. Failing to acquire the futuristic starship for the \[Root.Owner.GetName\] will severely hamper their war effort, not to mention the loss of one of their most decorated officers.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "MW Test"*
- **Target "tholianBaseFaction":**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"tholianBaseStation"* is set
    - Remember this as target *"tholianBasePos"*
  - **Every Controlled Fleet:**
    - Destroy Fleet: This
- **If the following is true:**
  - **None of the following:**
    - **Target "terran empire":**
      - Country flag *"defiant_project_2_failed"* is set
- **Then do:**
  - **Target "terran empire":**
    - Set country flag *"drydock_fed_hero_ship_nx"*
  - **The leader:**
    - Set leader flag *"defiant_leader"*
    - Remember this globally as target *"defiant_leader"*
    - Gain trait: **Defiant Captain**
    - Gain trait: **Legendary Admiral**
    - Set leader flag *"sthero"*
  - **Create a new fleet:**
    - Name: USS Defiant
    - **Settings:**
      - Can Upgrade: **yes**
      - Can Change Composition: **yes**
      - Uses Naval Capacity: **no**
    - **Effect:**
      - Transfer ownership to: The root scope -> The owner
      - **Create a new ship:**
        - Name: USS Defiant NCC-1764
        - Design: Constitution-Class
        - Graphical Culture: In Federation
        - Prefix: **no**
        - **Effect:**
          - Set ship flag *"preset_reg"*
      - **The newly created ship:**
        - Set ship flag *"hero_ship"*
        - Set ship flag *"USS_Defiant"*
        - Remember this globally as target *"USS_Defiant"*
      - Assign leader: Target "defiant leader"
      - Set Location: Root
      - Set fleet flag *"TerranUSSDefiant"*
      - Set fleet flag *"flag_ship"*
      - Set fleet flag *"flag_ship_constitution"*
  - **The owner:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"USS_Defiant"* is set
      - Apply modifier **"TOS"** for -1 days
      - Apply modifier **"Enterprise"** for -1 days
- Destroy Ship: This
- **Target "coalition of hope":**
  - Remember this as target *"coalition_of_hope"*
  - **Random Owned Pop Group:**
    - Remember this as target *"rebelSpecies"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:RebelSpecies
    - Name:
    - +3 Skill
  - **Create a new fleet:**
    - Name: Coalition Defence Fleet
    - **Effect:**
      - Transfer ownership to: Target "coalition of hope"
      - **Create a new ship:**
        - Name:
        - Design: Kumari
        - Graphical Culture: Andorian 01
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Design: Andorian Attack Ship
        - Graphical Culture: Andorian 01
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Design: Seleya
        - Graphical Culture: Vulcan 01
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Design: Vulcan Attack Ship
        - Graphical Culture: Vulcan 01
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Design: Skev
        - Graphical Culture: Tellarite 01
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Design: Tellarite Attack Ship
        - Graphical Culture: Tellarite 01
        - Prefix: **no**
      - Assign leader: last_created_leader
      - Set Location: Owner.Capital Scope
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - +150 Set Aggro Range
      - **Queue Actions:**
        - **Repeat:**
          - **Find Closest Planet:**
            - **Trigger:**
              - Id: Rebeldef2.Trigger.1
              - Is Planet: Event Target:Coalition Of Hope.Capital Scope
            - **Found Planet:**
              - Orbit Planet: THIS
              - **Wait:**
                - +20 Duration

## Options (3)

1. Set a course for \[Root.Owner.Capital.GetName\].
2. Set a course for \[coalition_of_hope.Capital.GetName\].
3. We will fight to the end!

## Option 1 of 3: Set a course for \[Root.Owner.Capital.GetName\].

Button text key: `STH_MirrorUniverse_event.17.a`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - Country flag *"defiant_project_2_failed"* is set

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Study the Defiant
    - Location: Event Target:Terran Empire.Capital Scope
- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.18](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md)

### Triggers events

- [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`)

## Option 2 of 3: Set a course for \[coalition_of_hope.Capital.GetName\].

Button text key: `STH_MirrorUniverse_event.17.b`

### Shows if

The option is only shown if:

- Target "coalition of hope" exists
- **The owner:**
  - Country flag *"defiant_project_2_failed"* is set

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Crush the Rebellion
    - Location: Event Target:Coalition Of Hope.Capital Scope
- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.19](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md)

### Triggers events

- [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`)

## Option 3 of 3: We will fight to the end!

Button text key: `STH_MirrorUniverse_event.17.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"defiant_project_2_failed"* is set

## Triggered By (1)

Events that fire this event:

- [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`) - via option 1 "The \[Root.Owner.GetName\] will not be denied!"

## Triggers (2)

Events this event fires:

- [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`) - from option 1
- [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`) <- **this event**

## Flags set by this event

`defiant_leader`, `drydock_fed_hero_ship_nx`, `flag_ship`, `flag_ship_constitution`, `hero_ship`, `preset_reg`, `sthero`, `TerranUSSDefiant`, `USS_Defiant`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
