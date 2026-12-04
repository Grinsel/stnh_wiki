# STH_war.300

- **Type:** Event
- **ID:** `STH_war.300`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.300](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.300)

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

- **Any one of:**
  - Is Difficulty: at least 5
  - Global flag *"sth_more_wars_mode"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 80
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 25
- Is player-controlled
- Is at peace
- Is Multiplayer: **no**
- **Not:** Country flag *"sth_more_war_cooldown"* is set
- **For any country where:**
  - Is at peace
  - Is independent
  - Used Naval Capacity Percent: more than 0.9
  - **Opinion Level:**
    - Who: Root
    - Level: at most poor
  - **Any one of:**
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Claim
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Ideology
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Subjugation
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Despoliation
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Trade Embargo
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Demilitarisation
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Borg Assimilation
    - **Has Casus Belli:**
      - **Target:** root
      - Type: Cb Pirate Raid
  - **None of these:**
    - Country flag *"sth_more_war_cooldown"* is set
    - Has Truce: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"war_target_root"*
- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
    - Is at peace
    - Is independent
    - Is not primitive
    - **None of these:**
      - Country flag *"sth_more_war_cooldown"* is set
      - Country flag *"sth_minor_country"* is set
      - Has Truce: Event Target:War Target Root
      - Global flag *"sth_more_war_cooldown_global"* is set
    - Sth Dominion Arc Owner War Allowed: **yes**
    - **Opinion Level:**
      - Who: Event Target:War Target Root
      - Level: at most poor
    - **Any one of:**
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Claim
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Ideology
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Subjugation
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Despoliation
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Trade Embargo
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Demilitarisation
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Borg Assimilation
      - **Has Casus Belli:**
        - **Target:** event_target:war_target_root
        - Type: Cb Pirate Raid
  - *Log: "More Wars:\[THIS.GetName\]"*
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 0`
        - **None of these:**
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Claim
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Ideology
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Subjugation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Despoliation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Trade Embargo
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Demilitarisation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Borg Assimilation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Pirate Raid
      - **Modifier:**
        - `add = 30`
        - Relative power: \[{"who":"event_target:war_target_root"},{"category":"fleet"},{"value":{"\>=":"inferior"}}\]
      - **Modifier:**
        - `add = 35`
        - Is Minor Country: **yes**
      - *Log: "More Wars:\[THIS.GetName\] - NONE"*
    - **40:**
      - **Modifier:**
        - `factor = 5`
        - Global flag *"sth_pulse.2_ON"* is set
      - **Modifier:**
        - `add = 20`
        - Relative power: \[{"who":"event_target:war_target_root"},{"category":"fleet"},{"value":{"\>=":"equivalent"}}\]
      - **Modifier:**
        - `factor = 0.5`
        - Relative power: \[{"who":"event_target:war_target_root"},{"category":"fleet"},{"value":"overwhelming"}\]
      - **Modifier:**
        - `add = 10`
        - Country flag *"significant_power"* is set
      - **Modifier:**
        - `add = 10`
        - Country flag *"major_faction"* is set
      - **Modifier:**
        - `add = 15`
        - Is Rival: Event Target:War Target Root
      - **Modifier:**
        - `factor = 1.5`
        - **None of these:**
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Claim
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Ideology
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Subjugation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Despoliation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Trade Embargo
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Demilitarisation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Borg Assimilation
          - **Has Casus Belli:**
            - **Target:** event_target:war_target_root
            - Type: Cb Pirate Raid
      - Set country flag *"sth_more_war_cooldown"* (15 years)
      - *Log: "More Wars - CLAIM:\[THIS.GetName\]"*
      - **If the following is true:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Despoliation
      - **Then do:**
        - *Log: "More Wars - DESP:\[THIS.GetName\]"*
        - Trigger event [STH_war.304](https://www.stnewhorizons.org/ai/events/STH_war.304.md) after 90 days (random delay up to 20 days)
      - **Otherwise, if:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Trade Embargo
      - **Then do:**
        - *Log: "More Wars - TRADE:\[THIS.GetName\]"*
        - Trigger event [STH_war.305](https://www.stnewhorizons.org/ai/events/STH_war.305.md) after 90 days (random delay up to 20 days)
      - **Otherwise, if:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Demilitarisation
      - **Then do:**
        - *Log: "More Wars - DEMIL:\[THIS.GetName\]"*
        - Trigger event [STH_war.306](https://www.stnewhorizons.org/ai/events/STH_war.306.md) after 90 days (random delay up to 20 days)
      - **Otherwise, if:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Pirate Raid
      - **Then do:**
        - *Log: "More Wars - Pirate:\[THIS.GetName\]"*
        - Trigger event [STH_war.308](https://www.stnewhorizons.org/ai/events/STH_war.308.md) after 90 days (random delay up to 20 days)
      - **Otherwise, if:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Claim
      - **Then do:**
        - Trigger event [STH_war.301](https://www.stnewhorizons.org/ai/events/STH_war.301.md) after 90 days (random delay up to 20 days)
      - **Otherwise, if:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Subjugation
      - **Then do:**
        - *Log: "More Wars - SUBJ:\[THIS.GetName\]"*
        - Trigger event [STH_war.302](https://www.stnewhorizons.org/ai/events/STH_war.302.md) after 90 days (random delay up to 20 days)
      - **Otherwise, if:**
        - **Has Casus Belli:**
          - **Target:** event_target:war_target_root
          - Type: Cb Ideology
      - **Then do:**
        - *Log: "More Wars - IDEO:\[THIS.GetName\]"*
        - Trigger event [STH_war.303](https://www.stnewhorizons.org/ai/events/STH_war.303.md) after 90 days (random delay up to 20 days)
- Set global flag *"sth_more_war_cooldown_global"* (1 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`
- `on_five_year_random_pulse_country`

## Triggers (7)

Events this event fires:

- [`STH_war.301`](https://www.stnewhorizons.org/ai/events/STH_war.301.md) - from the event's own effects (not a specific option)
- [`STH_war.302`](https://www.stnewhorizons.org/ai/events/STH_war.302.md) - from the event's own effects (not a specific option)
- [`STH_war.303`](https://www.stnewhorizons.org/ai/events/STH_war.303.md) - from the event's own effects (not a specific option)
- [`STH_war.304`](https://www.stnewhorizons.org/ai/events/STH_war.304.md) - from the event's own effects (not a specific option)
- [`STH_war.305`](https://www.stnewhorizons.org/ai/events/STH_war.305.md) - from the event's own effects (not a specific option)
- [`STH_war.306`](https://www.stnewhorizons.org/ai/events/STH_war.306.md) - from the event's own effects (not a specific option)
- [`STH_war.308`](https://www.stnewhorizons.org/ai/events/STH_war.308.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_war.300`](https://www.stnewhorizons.org/ai/events/STH_war.300.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.300`](https://www.stnewhorizons.org/ai/events/STH_war.300.md) <- **this event**
- depth 1: [`STH_war.301`](https://www.stnewhorizons.org/ai/events/STH_war.301.md)
- depth 1: [`STH_war.302`](https://www.stnewhorizons.org/ai/events/STH_war.302.md)
- depth 1: [`STH_war.303`](https://www.stnewhorizons.org/ai/events/STH_war.303.md)
- depth 1: [`STH_war.304`](https://www.stnewhorizons.org/ai/events/STH_war.304.md)
- depth 1: [`STH_war.305`](https://www.stnewhorizons.org/ai/events/STH_war.305.md)
- depth 1: [`STH_war.306`](https://www.stnewhorizons.org/ai/events/STH_war.306.md)
- depth 1: [`STH_war.308`](https://www.stnewhorizons.org/ai/events/STH_war.308.md)

## Flags set by this event

`sth_more_war_cooldown`, `sth_more_war_cooldown_global`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
