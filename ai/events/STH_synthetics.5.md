# Remembrance

- **Type:** Event
- **ID:** `STH_synthetics.5`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.5](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Remembrance (text key `STH_synthetics.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_chateauPicard` ([image](https://www.stnewhorizons.org/pictures/chateauPicard.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Having rescued Dahj it was clear to \[romulan_nova_rescue_leader.GetName\] that the young woman was telling the truth, and whilst she is battered and bruised from her encounter with those who tried to kill her, she carries herself with an assured calmness and determination. Dahj believes she has a lead on a scientist who fled \[Root.GetName\] following the attack on \[romulan_nova_rescue_planet.GetName\] and may know the location of her sister, but she will need to visit the National Archives but knowing that she is hunted it will be dangerous to travel alone.

\[romulan_nova_rescue_leader.GetName\] suggests an alternative plan, the team will need a ship to reach their destination and given the political climate it should not be affiliated with the military. If \[romulan_nova_rescue_leader.GetName\] is able to travel to the National Starport they will likely be able to secure the best possible vessel. A decision must be made.

## Options (2)

1. Travel to the National Archives.
2. Travel to the Starport.

## Option 1 of 2: Travel to the National Archives.

Button text key: `STH_synthetics.5.a`

### Effects

- Set country flag *"la_sirena_crew_helpedAsha"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 10`
        - **For any owned leader where:**
          - Leader flag *"la_sirena_crew_leader"* is set
          - Is Hero: OR Is Heroic Leader: OR Leader flag *"sthero"* is set OR Leader flag *"sthero1"* is set OR Leader flag *"jeanlucPicard"* is set
      - Set country flag *"la_sirena_crew_AD_alive_LS_good"*
      - Trigger event [STH_synthetics.6](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) after 5 days
      - Set country flag *"la_sirena_good"*
    - **30:**
      - Set country flag *"la_sirena_crew_AD_alive_LS_bad"*
      - Trigger event [STH_synthetics.6](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) after 5 days
      - Set country flag *"la_sirena_bad"*
    - **15:**
      - Set country flag *"la_sirena_crew_AD_dead_LS_good"*
      - Trigger event [STH_synthetics.7](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) after 5 days
      - Set country flag *"la_sirena_good"*
    - **5:**
      - Set country flag *"la_sirena_crew_AD_dead_LS_bad"*
      - Trigger event [STH_synthetics.7](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) after 5 days
      - Set country flag *"la_sirena_bad"*

### Triggers events

- [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)

### Flags set

`la_sirena_bad`, `la_sirena_crew_AD_alive_LS_bad`, `la_sirena_crew_AD_alive_LS_good`, `la_sirena_crew_AD_dead_LS_bad`, `la_sirena_crew_AD_dead_LS_good`, `la_sirena_crew_helpedAsha`, `la_sirena_good`

## Option 2 of 2: Travel to the Starport.

Button text key: `STH_synthetics.5.b`

### Effects

- Set country flag *"la_sirena_shipyard"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `factor = 5`
        - **For any owned leader where:**
          - Leader flag *"la_sirena_crew_leader"* is set
          - Is Hero: OR Is Heroic Leader: OR Leader flag *"sthero"* is set OR Leader flag *"sthero1"* is set OR Leader flag *"jeanlucPicard"* is set
      - Set country flag *"la_sirena_crew_AD_alive_LS_good"*
      - Set country flag *"la_sirena_good"*
      - Trigger event [STH_synthetics.6](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) after 5 days
    - **70:**
      - Set country flag *"la_sirena_crew_AD_dead_LS_good"*
      - Set country flag *"la_sirena_good"*
      - Trigger event [STH_synthetics.7](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) after 5 days

### Triggers events

- [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)

### Flags set

`la_sirena_crew_AD_alive_LS_good`, `la_sirena_crew_AD_dead_LS_good`, `la_sirena_good`, `la_sirena_shipyard`

## Triggers (2)

Events this event fires:

- [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`) - from option 1, option 2
- [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`) - from option 1, option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`) <- **this event**
- depth 1: [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`)
- depth 1: [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)
- depth 2: [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)
- depth 3: [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`)

## Flags set by this event

`la_sirena_bad`, `la_sirena_crew_AD_alive_LS_bad`, `la_sirena_crew_AD_alive_LS_good`, `la_sirena_crew_AD_dead_LS_bad`, `la_sirena_crew_AD_dead_LS_good`, `la_sirena_crew_helpedAsha`, `la_sirena_good`, `la_sirena_shipyard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
