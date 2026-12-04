# Shinzon defeated

- **Type:** Event
- **ID:** `STH_nemesis.24`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.24](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Shinzon defeated (text key `STH_nemesis.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

With a mighty explosion the mighty Reman Warbird Scimitar is destroyed taking with it the last hope the Reman's have, along with their leadership and beloved Shinzon.

The last outstanding questions is what should become of the remaining Reman population on the planet's surface. Purging them from the surface will serve as a stark reminder to all subjects of the empire that rebellions will not be tolerated, as well as a better understanding of how to build a replacement for the Scimitar - however it is unlikely the galactic community will take kindly to this action.

Sparing them will boost our Dilithium output and demonstrate we are not nothing like the mindless Klingon's who would surely not hesitate to wipe out their foes.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"shinzon_defeated"* is set
- Country flag *"shinzon_rebellion_1"* is set
- FROM exists
- **FromFrom:**
  - Fleet flag *"shinzon_rebellion_fleet_1"* is set
  - **The leader:**
    - Is Stnh Commander: **yes**
    - Leader flag *"shinzon_rebel_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"shinzon_defeated"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"shinzon_rebellion_country"* is set
  - Destroy country: yes

## Options (2)

1. Wipe out the remaining Remans on Remus.
2. There has been enough death for one day.

## Option 1 of 2: Wipe out the remaining Remans on Remus.

Button text key: `STH_nemesis.24.a`

### Effects

- Small Fixed Influence Cost: **yes**
- **Add Tech Progress:**
  - Tech: The Sword and the Scimitar
  - +0.9 Progress
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_nemesis.25](https://www.stnewhorizons.org/ai/events/STH_nemesis.25.md) after 2 days

### Triggers events

- [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.25.md) (`STH_nemesis.25`)

## Option 2 of 2: There has been enough death for one day.

Button text key: `STH_nemesis.24.b`

### Effects

- Small Fixed Unity Cost: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Dilithium
  - `value = 0.05`
- **Add Tech Progress:**
  - Tech: The Sword and the Scimitar
  - +0.1 Progress
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_nemesis.26](https://www.stnewhorizons.org/ai/events/STH_nemesis.26.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.26.md) (`STH_nemesis.26`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.25.md) (`STH_nemesis.25`) - from option 1
- [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.26.md) (`STH_nemesis.26`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`) <- **this event**
- depth 1: [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.25.md) (`STH_nemesis.25`)
- depth 1: [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.26.md) (`STH_nemesis.26`)

## Flags set by this event

`shinzon_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
