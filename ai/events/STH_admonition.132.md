# STH_admonition.132

- **Type:** Event
- **ID:** `STH_admonition.132`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.132](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.132)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"romulan_star_nova_cooldown"* is set
- Situation Progress: at least 35

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Randomly choose one of:**
    - **50:**
    - **25:**
      - **Pick a random system:**
        - **Where:**
          - Star flag *"romulan_homeworld"* is set
        - **Random System Planet:**
          - **Where:**
            - Has Carrier Flag: Planet Romulus OR Has Carrier Flag: Planet Remus
          - +5 Add Planet Devastation
          - **The owner:**
            - Trigger event [STH_admonition.133](https://www.stnewhorizons.org/ai/events/STH_admonition.133.md) after 1 days
        - **Random Fleet In System:**
          - **Where:**
            - **For any owned ship where:**
              - **The owner:**
                - Is the same as ROOT -> Owner
          - **Pick a random owned ship:**
            - **Where:**
              - **The owner:**
                - Is the same as ROOT -> Owner
            - +5 Reduce Hp Percent
    - **15:**
      - **Pick a random system:**
        - **Where:**
          - Star flag *"romulan_homeworld"* is set
        - **Random System Planet:**
          - **Where:**
            - Has Carrier Flag: Planet Romulus OR Has Carrier Flag: Planet Remus
          - +10 Add Planet Devastation
          - **The owner:**
            - Trigger event [STH_admonition.133](https://www.stnewhorizons.org/ai/events/STH_admonition.133.md) after 1 days
        - **Random Fleet In System:**
          - **Where:**
            - **For any owned ship where:**
              - **The owner:**
                - Is the same as ROOT -> Owner
          - **Pick a random owned ship:**
            - **Where:**
              - **The owner:**
                - Is the same as ROOT -> Owner
            - +10 Reduce Hp Percent
    - **15:**
      - **Pick a random system:**
        - **Where:**
          - Star flag *"romulan_homeworld"* is set
        - **Random System Planet:**
          - **Where:**
            - Has Carrier Flag: Planet Romulus OR Has Carrier Flag: Planet Remus
          - **The owner:**
            - Trigger event [STH_admonition.133](https://www.stnewhorizons.org/ai/events/STH_admonition.133.md) after 1 days
          - +15 Add Planet Devastation
        - **Random Fleet In System:**
          - **Where:**
            - **For any owned ship where:**
              - **The owner:**
                - Is the same as ROOT -> Owner
          - **Pick a random owned ship:**
            - **Where:**
              - **The owner:**
                - Is the same as ROOT -> Owner
            - +15 Reduce Hp Percent

## Triggers (1)

Events this event fires:

- [Solar eruption from the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.133.md) (`STH_admonition.133`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_admonition.132`](https://www.stnewhorizons.org/ai/events/STH_admonition.132.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.132`](https://www.stnewhorizons.org/ai/events/STH_admonition.132.md) <- **this event**
- depth 1: [Solar eruption from the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.133.md) (`STH_admonition.133`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
