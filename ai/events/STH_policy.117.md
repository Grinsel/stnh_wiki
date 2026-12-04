# STH_policy.117

- **Type:** Event
- **ID:** `STH_policy.117`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.117](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_policy_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- Has adopted tradition **Politicking**
- Is not an Assimilator
- Is independent
- Is at peace
- **Not:** Country flag *"coalition_outreach_ai_cooldown"* is set
- Country flag *"major_faction"* is set OR Country flag *"significant_power"* is set OR Is Major Country:
- Has Ai Personality: Federation Founders OR Is Xenophile OR Is Pacifist
- **Any one of:**
  - Has Federation: AND Is federation leader
  - **Not:** Has Federation:
- **For any country where:**
  - Is a normal country
  - Is not an Assimilator
  - Is independent
  - Has communications with The root scope
  - Has Federation: **yes**
  - Is not federation leader
  - Is at peace
  - **Not:** Is the same as The root scope
  - **Not:** Is In Federation With: Root
  - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"major_faction"* is set
- **Then do:**
  - **:**
    - +12 Chance
    - **Pick a random country:**
      - **Where:**
        - Is a normal country
        - Is not an Assimilator
        - Is independent
        - Has communications with The root scope
        - Has Federation: **yes**
        - Is not federation leader
        - Is at peace
        - **Not:** Is the same as The root scope
        - **Not:** Is In Federation With: Root
        - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
      - Remember this as target *"coalitionOutreachAITarget"*
- **Otherwise, if:**
  - Country flag *"significant_power"* is set
- **Then do:**
  - **:**
    - +8 Chance
    - **Pick a random country:**
      - **Where:**
        - Is a normal country
        - Is not an Assimilator
        - Is independent
        - Has communications with The root scope
        - Has Federation: **yes**
        - Is not federation leader
        - Is at peace
        - **Not:** Is the same as The root scope
        - **Not:** Is In Federation With: Root
        - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
      - Remember this as target *"coalitionOutreachAITarget"*
- **Otherwise:**
  - **:**
    - +5 Chance
    - **Pick a random country:**
      - **Where:**
        - Is a normal country
        - Is not an Assimilator
        - Is independent
        - Has communications with The root scope
        - Has Federation: **yes**
        - Is not federation leader
        - Is at peace
        - **Not:** Is the same as The root scope
        - **Not:** Is In Federation With: Root
        - **Not:** Country flag *"coalition_outreach_recent_offer:@Root"* is set
      - Remember this as target *"coalitionOutreachAITarget"*
- **If the following is true:**
  - Target "coalitionOutreachAITarget" exists
- **Then do:**
  - Set country flag *"coalition_outreach_ai_cooldown"* (1440 days)
  - Set country flag *"coalition_outreach_cooldown:@event_target:coalitionOutreachAITarget"* (720 days)
  - **Target "coalitionOutreachAITarget":**
    - Set country flag *"coalition_outreach_recent_offer:@Root"* (720 days)
    - Trigger event [STH_policy.115](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) after 2 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 9: [Coalition Realignment](https://www.stnewhorizons.org/ai/events/STH_policy.110.md) (`STH_policy.110`)
- depth 10: [`STH_policy.115`](https://www.stnewhorizons.org/ai/events/STH_policy.115.md)
- depth 11: [`STH_policy.117`](https://www.stnewhorizons.org/ai/events/STH_policy.117.md) <- **this event**

## Flags set by this event

`coalition_outreach_ai_cooldown`, `coalition_outreach_cooldown:@event_target:coalitionOutreachAITarget`, `coalition_outreach_recent_offer:@Root`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
