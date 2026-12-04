# Solar flare causes system wide damage

- **Type:** Event
- **ID:** `STH_admonition.103`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.103](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.103)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Solar flare causes system wide damage (text key `STH_admonition.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Damage reports across the planets Romulus and Remus are still coming in, it appears that a massive corona eruption occurred in the early hours of the Romulan morning wreaking havoc across the twin worlds.

There can be no denying the situation playing out within the Romulan home system and the strange goings on within the star at the heart of the system. Voices of concern are now ringing out across both the public and private sectors and even the normally stoical plebeians are daring to speak up and demand action.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - Country flag *"romulus_star_nova_1"* is set
  - **Then do:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"romulan_homeworld"* is set
      - **Random System Planet:**
        - **Where:**
          - Has Carrier Flag: Planet Romulus OR Has Carrier Flag: Planet Remus
        - +5 Add Planet Devastation
      - **Random Fleet In System:**
        - **Where:**
          - **For any owned ship where:**
            - **The owner:**
              - Is the same as ROOT -> Owner
        - **Pick a random owned ship:**
          - **Where:**
            - **The owner:**
              - Is the same as ROOT -> Owner
          - +30 Reduce Hp Percent
  - **If the following is true:**
    - **Not:** Country flag *"romulus_star_nova_1"* is set
  - **Then do:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"romulan_homeworld"* is set
      - **Random System Planet:**
        - **Where:**
          - Has Carrier Flag: Planet Romulus OR Has Carrier Flag: Planet Remus
        - +35 Add Planet Devastation
      - **Random Fleet In System:**
        - **Where:**
          - **For any owned ship where:**
            - **The owner:**
              - Is the same as ROOT -> Owner
        - **Pick a random owned ship:**
          - **Where:**
            - **The owner:**
              - Is the same as ROOT -> Owner
          - +99 Reduce Hp Percent
        - **Pick a random owned ship:**
          - **Where:**
            - **The owner:**
              - Is the same as ROOT -> Owner
          - Destroy Ship: THIS

## Options (3)

1. Investigate the Sun's behaviour.
2. They must accept there is nothing to fear.
3. Investigate the Sun's behaviour.

## Option 1 of 3: Investigate the Sun's behaviour.

Button text key: `STH_admonition.103.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Investigate strange behaviour of Star
    - Location: Event Target:Romulan Star
- Set Situation Locked: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 3: They must accept there is nothing to fear.

Button text key: `STH_admonition.103.b`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_admonition.136](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) after 250 days (random delay up to 30 days)
- Set global flag *"romulan_star_nova_in_progress"*
- Abort Situation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)

### Flags set

`romulan_star_nova_in_progress`

## Option 3 of 3: Investigate the Sun's behaviour.

Button text key: `STH_admonition.103.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is AI-controlled

### Effects

- Set global flag *"romulan_star_nova_in_progress"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Flags set

`romulan_star_nova_in_progress`

## Triggers (1)

Events this event fires:

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`) - from option 2

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`) <- **this event**
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)
- depth 4: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`)
- depth 5: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.140.md) (`STH_admonition.140`)
- depth 5: [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.142.md) (`STH_admonition.142`)
- depth 6: [The Romulan Free State](https://www.stnewhorizons.org/ai/events/STH_admonition.143.md) (`STH_admonition.143`)
- depth 6: [`STH_admonition.144`](https://www.stnewhorizons.org/ai/events/STH_admonition.144.md)
- depth 6: [Reman Indepedance](https://www.stnewhorizons.org/ai/events/STH_admonition.2000.md) (`STH_admonition.2000`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Romulan Leader assassinated](https://www.stnewhorizons.org/ai/events/STH_admonition.123.md) (`STH_admonition.123`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [Devastating Synth attack against \[romulan_nova_rescue_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.127.md) (`STH_admonition.127`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [`STH_synthetics.2`](https://www.stnewhorizons.org/ai/events/STH_synthetics.2.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Planet of Androids found on Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.100.md) (`STH_synthetics.100`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 9: [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`)
- depth 9: [Soji Asha dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.33.md) (`STH_synthetics.33`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [`STH_synthetics.301`](https://www.stnewhorizons.org/ai/events/STH_synthetics.301.md)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) (`STH_synthetics.38`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)
- depth 13: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.39.md) (`STH_synthetics.39`)
- depth 13: [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`)
- depth 13: [Fenris Rangers to the rescue](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) (`STH_synthetics.46`)
- depth 13: [\[synthetics_fenris_exile.GetName\] has arrived to help](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) (`STH_synthetics.47`)
- depth 14: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) (`STH_synthetics.42`)
- depth 14: [`STH_synthetics.213`](https://www.stnewhorizons.org/ai/events/STH_synthetics.213.md)

## Flags set by this event

`romulan_star_nova_in_progress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
