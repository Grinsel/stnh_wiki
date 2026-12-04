# Rebellion Crushed

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.40`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.40](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.40)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Rebellion Crushed (text key `STH_MirrorUniverse_event.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_destroy_vulcans` ([image](https://www.stnewhorizons.org/pictures/defiant_destroy_vulcans.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] led a ground assault against the Rebel Fortress on the surface of \[coalition_of_hope.Capital.GetName\], hoping to personally end the Rebellion by defeating their leaders in combat. However, whilst \[Root.GetLeaderName\] was an accomplished starship commander and fleet tactician, \[Root.GetLeaderName\] was not a ground soldier and the odds were stacked high.

\[Root.GetLeaderName\]'s ground forces managed to storm the Rebel base and made quick work of their soldiers. The Rebel leaders were surrounded and \[Root.GetLeaderName\] personally executed the lot of them, but not before making them order the rest of the Rebellion's forces to surrender.

With the Rebellion crushed, the \[terran_empire.GetName\] can look forward to a prosperous future...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "coalition of hope":**
  - **Every Controlled Fleet:**
    - Destroy Fleet: This
  - **For every owned planet:**
    - **Random Owned Pop Group:**
      - **Where:**
        - **Not:** Is the same species as The root scope -> The owner
      - Kill Single Pop: **yes**
    - **Create Pop Group:**
      - Species: Root.Owner
    - Transfer ownership to: The root scope -> The owner
    - Remove modifier **"Land Appropriated"**

## Options (1)

1. Victory is ours!

## Option 1 of 1: Victory is ours!

Button text key: `STH_MirrorUniverse_event.40.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"terran_empire"* is set
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"USS_Defiant"* is set
      - **The fleet:**
        - Set Location: Event Target:Terran Empire.Capital Scope
    - Remove country flag *"alien_rebellion_begun"*
    - Set country flag *"alien_rebellion_crisis_completed"*
    - Remove country flag *"DefiantChainActive"*
- **The owner:**
  - End event chain: *"capture_defiant_chain"*
- **The owner:**
  - **If the following is true:**
    - **The owner:**
      - Country flag *"DefiantFlagshipHeroSuccess"* is set
    - Is an Earth story empire OR Is Any Starfleet Empire:
  - **Then do:**
    - ***Behind the scenes:***
      - Trigger event [STH_MirrorUniverse_event.54](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md)

### Triggers events

- [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`)

### Flags set

`alien_rebellion_crisis_completed`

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
- depth 3: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`) <- **this event**
- depth 3: [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `capture_defiant_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_defiant_in_base2`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (17):** [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`), [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`), [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.15.md) (`STH_MirrorUniverse_event.15`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.16.md) (`STH_MirrorUniverse_event.16`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`), [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.36.md) (`STH_MirrorUniverse_event.36`), [Rebel Resolve](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.37.md) (`STH_MirrorUniverse_event.37`), [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.44.md) (`STH_MirrorUniverse_event.44`), [Failed Insurrection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.45.md) (`STH_MirrorUniverse_event.45`), [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`), [Failed Future](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.47.md) (`STH_MirrorUniverse_event.47`)

## Flags set by this event

`alien_rebellion_crisis_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
