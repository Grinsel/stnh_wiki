# T'Kuvma Defeated

- **Type:** Event
- **ID:** `STH_galactic_war.105`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.105](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** T'Kuvma Defeated (text key `STH_galactic_war.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

The traitor T'Kuvma and his House of crazed fools has been crushed in glorious combat against the true warriors of the Klingon Empire. Let this be a lesson to any House that feels it is bigger than the Empire.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set
- **Not:** Country flag *"tkuvma_defeated"* is set
- Country flag *"tkuvma_rebellion"* is set
- FROM exists
- **FromFrom:**
  - Fleet flag *"ship_of_dead_fleet"* is set
  - **The leader:**
    - Is Stnh Commander: **yes**
    - Leader flag *"house_of_tkuvma_tkuvmaLeader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"tkuvma_defeated"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"tkuvma_rebellion_country"* is set
  - Destroy country: yes

## Options (1)

1. Glory to the Empire.

## Option 1 of 1: Glory to the Empire.

Button text key: `STH_galactic_war.105.a`

### Effects

- Gain Influence +150, Unity +200
- **Add Tech Progress:**
  - Tech: The Ship of the Dead
  - +0.9 Progress

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`tkuvma_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
