# New Leadership

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.46`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.46](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.46)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** New Leadership (text key `STH_MirrorUniverse_event.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] ordered the Defiant to target Imperial Starfleet Command and commanded that the Admiralty either submit to \[Root.Leader.GetHerHis\] rule or be destroyed. Naturally, they refused and ordered the planet's defence grid be turned against the Defiant.

\[Root.GetLeaderName\] managed to evade Earth's defences and beamed down to the Imperial Palace to challenge \[terran_empire.GetRulerTitle\] \[terran_empire.GetRulerName\] for the throne. The \[terran_empire.GetRulerTitle\]'s personal guards tried to stop \[Root.GetLeaderName\], but \[Root.Leader.GetSheHe\] managed to defeat the guards and the \[terran_empire.GetRulerTitle\] as well, becoming the new ruler of the \[terran_empire.GetName\].

The scientists studying the Defiant believe that it will take many years to fully understand its futuristic technology, and it is unlikely they can do anything in the meantime to rapidly develop any new weapons. However, it is only a matter of time before they do...

## Options (1)

1. Good times ahead!

## Option 1 of 1: Good times ahead!

Button text key: `STH_MirrorUniverse_event.46.a`

### Effects

- ***Behind the scenes:***
  - **Target "terran empire":**
    - Remove country flag *"alien_rebellion_crisis"*
    - Set country flag *"alien_rebellion_crisis_completed"*
    - **Kill leader:**
      - Ruler: **yes**
      - Show Notification: **no**
      - Heir: **yes**
    - **Kill leader:**
      - Ruler: **yes**
      - Show Notification: **no**
      - Heir: **no**
    - Assign leader: Target "defiant leader"
    - **If the following is true:**
      - **The owner:**
        - Country flag *"DefiantFlagshipHeroSuccess"* is set
      - Is an Earth story empire OR Is Any Starfleet Empire:
    - **Then do:**
      - ***Behind the scenes:***
        - Trigger event [STH_MirrorUniverse_event.54](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md)
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"USS_Defiant"* is set
      - **The fleet:**
        - Remember this as target *"defiantFleet"*
    - **Create a new fleet:**
      - Name: USS Defiant
      - **Settings:**
        - Can Upgrade: **no**
      - **Effect:**
        - Transfer ownership to: The root scope -> The owner
        - **Create a new ship:**
          - Name: USS Defiant
          - Design: Constitution
          - Graphical Culture: In Federation
          - Prefix: **no**
        - Set Location: Event Target:DefiantFleet
        - **The newly created ship:**
          - Set ship flag *"hero_ship"*
          - Set ship flag *"USS_Defiant"*
          - Remember this globally as target *"USS_Defiant"*
        - **Target "defiantFleet":**
          - Delete Fleet: This
        - Set fleet flag *"TerranUSSDefiant"*
        - Set fleet flag *"flag_ship"*
        - Remember this globally as target *"USS_Defiant"*
- **The owner:**
  - End event chain: *"capture_defiant_chain"*
  - Remove country flag *"DefiantChainActive"*
  - Set country flag *"drydock_fed_hero_ship_constitution"*

### Triggers events

- [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`)

### Flags set

`alien_rebellion_crisis_completed`, `drydock_fed_hero_ship_constitution`, `flag_ship`, `hero_ship`, `TerranUSSDefiant`, `USS_Defiant`

## Triggers (1)

Events this event fires:

- [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`)
- depth 1: [Crush the Rebellion](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md) (`STH_MirrorUniverse_event.39`)
- depth 1: [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`)
- depth 2: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`)
- depth 3: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`)
- depth 3: [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `capture_defiant_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_defiant_in_base2`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (17):** [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`), [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`), [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.15.md) (`STH_MirrorUniverse_event.15`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.16.md) (`STH_MirrorUniverse_event.16`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`), [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.36.md) (`STH_MirrorUniverse_event.36`), [Rebel Resolve](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.37.md) (`STH_MirrorUniverse_event.37`), [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`), [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.44.md) (`STH_MirrorUniverse_event.44`), [Failed Insurrection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.45.md) (`STH_MirrorUniverse_event.45`), [Failed Future](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.47.md) (`STH_MirrorUniverse_event.47`)

## Flags set by this event

`alien_rebellion_crisis_completed`, `drydock_fed_hero_ship_constitution`, `flag_ship`, `hero_ship`, `TerranUSSDefiant`, `USS_Defiant`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
