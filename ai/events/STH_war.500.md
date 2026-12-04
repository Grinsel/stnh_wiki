# STH_war.500

- **Type:** Event
- **ID:** `STH_war.500`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.500](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Is at war
- Def War Exhaustion Sum: more than 40
- Is a normal country
- Is not an Assimilator
- Is Undine Empire: **no**
- Is not a Fallen Empire
- **Not:** Country flag *"war_sos_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"war_attacker_country"*
  - Set country flag *"war_attacker_country"* (30 days)
- **FROMFROM:**
  - Remember this as target *"destroyed_fleet"*
- **Randomly choose one of:**
  - **40:**
    - Trigger event [STH_war.501](https://www.stnewhorizons.org/ai/events/STH_war.501.md) after 7 days
  - **50:**
    - Set country flag *"war_sos_cooldown"* (180 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_lost`

## Triggers (1)

Events this event fires:

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.501.md) (`STH_war.501`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.500`](https://www.stnewhorizons.org/ai/events/STH_war.500.md) <- **this event**
- depth 1: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.501.md) (`STH_war.501`)
- depth 2: [A call for help](https://www.stnewhorizons.org/ai/events/STH_war.502.md) (`STH_war.502`)
- depth 3: [Aid in our darkest hour](https://www.stnewhorizons.org/ai/events/STH_war.503.md) (`STH_war.503`)
- depth 3: [Abandoned by our neighbours](https://www.stnewhorizons.org/ai/events/STH_war.504.md) (`STH_war.504`)
- depth 3: [\[war_sos_help_country.GetName\] joins the war against us](https://www.stnewhorizons.org/ai/events/STH_war.505.md) (`STH_war.505`)

## Flags set by this event

`war_attacker_country`, `war_sos_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
