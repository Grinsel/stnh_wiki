# Upgrade Denied

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.44`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.44](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.44)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Upgrade Denied (text key `STH_MirrorUniverse_event.44.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_destroyed` ([image](https://www.stnewhorizons.org/pictures/defiant_destroyed.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] has successfully delivered the Defiant to Imperial Starfleet Command as ordered. The Admiralty and the \[terran_empire.GetRulerTitle\] have rewarded \[Root.Leader.GetHerHim\] with high honours and formal command of the Defiant. It would seem that a promising career is in the cards for \[Root.GetLeaderName\], as well as the technological advancement of the \[Root.Owner.GetName\].

However, whilst studying the weapons aboard the Defiant, one of the scientists appears to have triggered the self-destruct and destroyed the ship, killing \[Root.GetLeaderName\] in the explosion.

Imperial Starfleet Intelligence believes the scientist, who has since disappeared, was actually working for a foreign power.

The Defiant is gone and, along with it, all the futuristic technology that the \[Root.Owner.GetName\] had hoped to gain.

## Options (1)

1. A tragic waste...

## Option 1 of 1: A tragic waste...

Button text key: `STH_MirrorUniverse_event.44.a`

### Effects

- **The owner:**
  - End event chain: *"capture_defiant_chain"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"terran_empire"* is set
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"USS_Defiant"* is set
      - **The fleet:**
        - **The leader:**
          - Lose trait: **Defiant Captain**
        - Destroy Fleet: This
    - Remove country flag *"drydock_fed_hero_ship_nx"*
    - Remove country flag *"DefiantChainActive"*

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `capture_defiant_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_defiant_in_base2`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (17):** [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`), [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`), [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.15.md) (`STH_MirrorUniverse_event.15`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.16.md) (`STH_MirrorUniverse_event.16`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`), [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.36.md) (`STH_MirrorUniverse_event.36`), [Rebel Resolve](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.37.md) (`STH_MirrorUniverse_event.37`), [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`), [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`), [Failed Insurrection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.45.md) (`STH_MirrorUniverse_event.45`), [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`), [Failed Future](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.47.md) (`STH_MirrorUniverse_event.47`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
