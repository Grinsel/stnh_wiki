# Join the Alliance

- **Type:** Event
- **ID:** `STH_tng_mu.3`
- **Listed in:** [Events > STH_tng_mu](https://www.stnewhorizons.org/ai/events/groups/sth-tng-mu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.3](https://www.stnewhorizons.org/events.html?namespace=STH_tng_mu&selectedEvent=STH_tng_mu.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng_mu` (faction: generic, category: misc, 12 events)
- **Title:** Join the Alliance (text key `STH_tng_mu.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_tng_mu_scenario_mechanics.txt`

## Description

The Prophets have brought us our liberation from the Terrans, but many pragmatists believe the real source of our liberation is the powerful Klingon-Cardassian Alliance and they stand before us offering us the chance to join their forces so that we may never again fear the phaser of another empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"bajoran_player"*
- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"bajoran_ruler"*
- Remove modifier **"Bajoran Resistance Cells"**
- Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
- Remove modifier **"Occupation"**

## Options (3)

1. Become the Alliance.
2. Join the Alliance.
3. Reject the Alliance.

## Option 1 of 3: Become the Alliance.

Button text key: `STH_tng_mu.3.b`

### Requires

The option can only be picked if:

- Is player-controlled

### Effects

- **For every owned planet:**
  - Transfer ownership to: Target "klingon cardassian alliance"
- **For every owned fleet:**
  - Transfer ownership to: Target "klingon cardassian alliance"
- **For every owned leader:**
  - Transfer ownership to: Target "klingon cardassian alliance"
- **Target "klingon cardassian alliance":**
  - Set Player: Event Target:Bajoran Player
- Remove modifier **"Bajoran Resistance Cells"**
- Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
- Remove modifier **"Occupation"**
- Set Graphical Culture: Kc Alliance 01
- **Give Technology:**
  - Tech: Patrol Frigate Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Destroyer Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Cruiser Blueprints
  - Message: **no**
- **Give Technology:**
  - Tech: Battlecruiser Blueprints
  - Message: **no**

## Option 2 of 3: Join the Alliance.

Button text key: `STH_tng_mu.3.a`

### Requires

The option can only be picked if:

- Is AI-controlled

### Effects

- **For every owned planet:**
  - Transfer ownership to: Target "klingon cardassian alliance"
- **For every owned fleet:**
  - Transfer ownership to: Target "klingon cardassian alliance"
- **For every owned leader:**
  - Transfer ownership to: Target "klingon cardassian alliance"
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_cardassian_alliance"* is set
  - Trigger event [STH_tng_mu.4](https://www.stnewhorizons.org/ai/events/STH_tng_mu.4.md) after 2 days
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remove modifier **"Bajoran Resistance Cells"**
  - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
  - Remove modifier **"Occupation"**
  - Remove planet flag *"bajoran_resistance"*
  - Remove planet flag *"tng_bajor_occupation_start"*

### Triggers events

- [Bajor joins the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.4.md) (`STH_tng_mu.4`)

## Option 3 of 3: Reject the Alliance.

Button text key: `STH_tng_mu.3.c`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggers (1)

Events this event fires:

- [Bajor joins the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.4.md) (`STH_tng_mu.4`) - from option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Join the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.3.md) (`STH_tng_mu.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Join the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.3.md) (`STH_tng_mu.3`) <- **this event**
- depth 1: [Bajor joins the Alliance](https://www.stnewhorizons.org/ai/events/STH_tng_mu.4.md) (`STH_tng_mu.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
