# Peace conference sabotaged

- **Type:** Event
- **ID:** `STH_occupation_situation.115`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.115](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.115)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Peace conference sabotaged (text key `STH_occupation_situation.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

\[Root.GetRulerTitle\] those treacherous Bajoran fools have betrayed the gracious offer of peace and reconciliation we have offered them.

An explosive planted on the \[assassinated_ship.GetName\] destroyed the ship and our delegate \[assassinated_cardassian.GetName\]. There are strong calls from Cardassia that we have been too lenient and must react with Cardassian vengeance.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"assassinated_cardassian"*
- Remember this as target *"assassinated_ship"*
- Destroy Ship: THIS

## Options (2)

1. Punish the Bajoran people.
2. Attempt to root out the terrorists.

## Option 1 of 2: Punish the Bajoran people.

Button text key: `STH_occupation_situation.115.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor
    - **Any Owned Pop Group:**
      - Species class is **Humanoid**

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Bajor
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - +3 Add Planet Devastation
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - **Randomly choose one of:**
      - **90:**
        - Trigger event [STH_occupation_situation.106](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) after 100 days (random delay up to 100 days)
      - **10:**
        - Trigger event [STH_occupation_situation.130](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) after 30 days (random delay up to 100 days)

### Triggers events

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)

## Option 2 of 2: Attempt to root out the terrorists.

Button text key: `STH_occupation_situation.115.b`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - **Randomly choose one of:**
      - **60:**
        - Trigger event [STH_occupation_situation.106](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) after 360 days (random delay up to 30 days)
      - **40:**
        - Trigger event [STH_occupation_situation.130](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) after 30 days (random delay up to 30 days)

### Triggers events

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)

## Triggers (2)

Events this event fires:

- [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`) - from option 1, option 2
- [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`) - from option 1, option 2

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`) <- **this event**
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [`STH_bajoran_mechanics.1000`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.1000.md)
- depth 2: [Cardassia Denies us Liberation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.107.md) (`STH_occupation_situation.107`)
- depth 2: [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.108.md) (`STH_occupation_situation.108`)
- depth 3: [`STH_occupation_situation.111`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.111.md)
- depth 3: [Bajor Breaks from Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.113.md) (`STH_occupation_situation.113`)
- depth 3: [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.109.md) (`STH_occupation_situation.109`)
- depth 3: [Cardassia withdraws from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.110.md) (`STH_occupation_situation.110`)
- depth 2: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`)
- depth 3: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.71.md) (`STH_occupation_situation.71`)
- depth 3: [The Bajoran Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.102.md) (`STH_occupation_situation.102`)
- depth 4: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.70.md) (`STH_occupation_situation.70`)
- depth 4: [Bajoran Freedom Granted](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.72.md) (`STH_occupation_situation.72`)
- depth 4: [Bajoran Freedom Rejected](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.73.md) (`STH_occupation_situation.73`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 4: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.83.md) (`STH_occupation_situation.83`)
- depth 3: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`)
- depth 3: [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)
- depth 3: [Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.81.md) (`STH_occupation_situation.81`)
- depth 5: [Trouble brewing on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.85.md) (`STH_occupation_situation.85`)
- depth 4: [A further oppertunity](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.79.md) (`STH_occupation_situation.79`)
- depth 4: [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.121.md) (`STH_occupation_situation.121`)
- depth 4: [Cardassian Citizens Killed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.122.md) (`STH_occupation_situation.122`)
- depth 4: [Ship Sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.123.md) (`STH_occupation_situation.123`)
- depth 4: [Transport Vanishes](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.124.md) (`STH_occupation_situation.124`)
- depth 5: [`STH_occupation_situation.120`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.120.md)
- depth 5: [`STH_occupation_situation.88`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.88.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
