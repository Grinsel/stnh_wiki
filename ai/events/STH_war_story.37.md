# Another Planet under attack!

- **Type:** Event
- **ID:** `STH_war_story.37`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.37](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Another Planet under attack! (text key `STH_war_story.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseXindiWeaponSuccess1` ([image](https://www.stnewhorizons.org/pictures/expanseXindiWeaponSuccess1.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Our sensors in orbit of \[attacked_member_planet2.GetName\] have picked up a potential early warning sign that this world is about to be attacked by the same foes that has attacked us repeatedly over the last few years.

We should send a fleet to engage and defend our border world and hopefully uncover who is attacking us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: New Member Planet
  - Remember this as target *"attacked_member_planet2"*
  - **The planet:**
    - Set Carrier Flag: Attacked Member Planet2
  - +5 Add Planet Devastation

## Options (1)

1. Send Aid.

## Option 1 of 1: Send Aid.

Button text key: `STH_war_story.34.a`

### Effects

- **Enable special project:**
  - Name: Planet under attack
  - Location: Event Target:Attacked Member Planet2
- **Enable special project:**
  - Name: Planet under attack
  - Location: Event Target:Attacked Member Planet2

## Triggered By (2)

Events that fire this event:

- [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`) - via option 3 "Destroy them."
- [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.98.md) (`STH_war_story.98`) - via option 3 "Destroy them."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 22.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [`theFederation.14`](https://www.stnewhorizons.org/ai/events/theFederation.14.md)
- depth 19: [Starfleet Command](https://www.stnewhorizons.org/ai/events/theFederation.16.md) (`theFederation.16`)
- depth 20: [New leaders to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.15.md) (`theFederation.15`)
- depth 21: [Threats to the Raptors Rule](https://www.stnewhorizons.org/ai/events/STH_war_story.30.md) (`STH_war_story.30`)
- depth 22: [Another Planet under attack!](https://www.stnewhorizons.org/ai/events/STH_war_story.37.md) (`STH_war_story.37`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
