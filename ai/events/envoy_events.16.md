# envoy_events.16

- **Type:** Event
- **ID:** `envoy_events.16`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.16](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `envoy_events.txt`

## Trigger Conditions

The event can only fire if:

- **For any envoy where:**
  - **Has Envoy Task:**
    - Task: In Federation
- **The federation:**
  - **For any member where:**
    - Is not a Gestalt Consciousness
    - **Opposing Ethics Divergence:**
      - Steps: at least 3
      - Who: Root
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: In Federation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"dispute_member_1"*
- **The federation:**
  - **Random Member:**
    - **Where:**
      - Is not a Gestalt Consciousness
      - **Opposing Ethics Divergence:**
        - Steps: at least 3
        - Who: Root
      - **For any envoy where:**
        - **Has Envoy Task:**
          - Task: In Federation
    - Remember this as target *"dispute_member_2"*
- **Randomly choose one of:**
  - **1:**
    - Remember this as target *"dispute_winner"*
    - **Pick a random envoy:**
      - **Where:**
        - **Has Envoy Task:**
          - Task: In Federation
      - Remember this as target *"dispute_winner_envoy"*
    - **Target "dispute member 2":**
      - Remember this as target *"dispute_loser"*
      - **Pick a random envoy:**
        - **Where:**
          - **Has Envoy Task:**
            - Task: In Federation
        - Remember this as target *"dispute_loser_envoy"*
      - Trigger event [envoy_events.17](https://www.stnewhorizons.org/ai/events/envoy_events.17.md)
    - **Modifier:**
      - `factor = 0.75`
      - **Target "dispute member 2":**
        - Is federation leader
    - **Modifier:**
      - `factor = 0.25`
      - **Target "dispute member 2":**
        - Is federation leader
      - **The federation:**
        - Has Federation Type: Hegemony
    - **Modifier:**
      - `factor = 0.85`
      - **The federation:**
        - **Count Member:**
          - Count: at least 2
          - **Where:**
            - **Opposing Ethics Divergence:**
              - Steps: at most 1
              - Who: Event Target:Dispute Member 2
    - **Modifier:**
      - `factor = 0.75`
      - **The federation:**
        - **Count Member:**
          - Count: at least 3
          - **Where:**
            - **Opposing Ethics Divergence:**
              - Steps: at most 1
              - Who: Event Target:Dispute Member 2
  - **1:**
    - Remember this as target *"dispute_loser"*
    - **Pick a random envoy:**
      - **Where:**
        - **Has Envoy Task:**
          - Task: In Federation
      - Remember this as target *"dispute_loser_envoy"*
    - **Target "dispute member 2":**
      - Remember this as target *"dispute_winner"*
      - **Pick a random envoy:**
        - **Where:**
          - **Has Envoy Task:**
            - Task: In Federation
        - Remember this as target *"dispute_winner_envoy"*
    - Trigger event [envoy_events.17](https://www.stnewhorizons.org/ai/events/envoy_events.17.md)
    - **Modifier:**
      - `factor = 0.75`
      - Is federation leader
    - **Modifier:**
      - `factor = 0.25`
      - Is federation leader
      - **The federation:**
        - Has Federation Type: Hegemony
    - **Modifier:**
      - `factor = 0.85`
      - **The federation:**
        - **Count Member:**
          - Count: at least 2
          - **Where:**
            - **Opposing Ethics Divergence:**
              - Steps: at most 1
              - Who: Root
    - **Modifier:**
      - `factor = 0.75`
      - **The federation:**
        - **Count Member:**
          - Count: at least 3
          - **Where:**
            - **Opposing Ethics Divergence:**
              - Steps: at most 1
              - Who: Root

## Triggers (1)

Events this event fires:

- [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.17.md) (`envoy_events.17`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`envoy_events.16`](https://www.stnewhorizons.org/ai/events/envoy_events.16.md) <- **this event**
- depth 1: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.17.md) (`envoy_events.17`)
- depth 2: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.18.md) (`envoy_events.18`)
- depth 2: [Disputes Among Allies](https://www.stnewhorizons.org/ai/events/envoy_events.19.md) (`envoy_events.19`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
