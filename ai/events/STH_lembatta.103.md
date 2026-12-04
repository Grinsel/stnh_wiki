# The Sable Moon Archive

- **Type:** Event
- **ID:** `STH_lembatta.103`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.103](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.103)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Sable Moon Archive (text key `STH_lembatta.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The shelters on \[From.GetName\] have long since failed, but not before preserving a handful of field journals and a sealed sensor core. For a brief period, survivors from the Acheron mission endured here and continued their work. Their notes speak of an artificial lattice hidden behind the cluster's natural radiation veil, a network they called the Ashen Veil.

The final entries are divided between fear and fascination. Some officers wanted to flee. Others believed the network concealed a discovery too important to abandon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_site_sable_moon_complete"*
  - **If the following is true:**
    - Country flag *"lembatta_stage_6_reached"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.130](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md)

## Options (2)

1. Study the survivors' medical journals.
2. Secure the sealed sensor core.

## Option 1 of 2: Study the survivors' medical journals.

Button text key: `STH_lembatta.103.a`

### Effects

- **Small Scaling Research Reward:**
  - Research Type: Society Research

## Option 2 of 2: Secure the sealed sensor core.

Button text key: `STH_lembatta.103.b`

### Effects

- Medium Artifacts Reward: **yes**
- **The owner:**
  - **If the following is true:**
    - **Not:** Country flag *"lembatta_sable_moon_digsite_discovered"* is set
  - **Then do:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Lembatta Sable Moon
      - Create Archaeological Site: The Sable Moon Archive
    - Set country flag *"lembatta_sable_moon_digsite_discovered"*

### Flags set

`lembatta_sable_moon_digsite_discovered`

## Triggers (1)

Events this event fires:

- [`STH_lembatta.130`](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`) <- **this event**
- depth 1: [`STH_lembatta.130`](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md)
- depth 2: [A Mask Beneath the Radiation](https://www.stnewhorizons.org/ai/events/STH_lembatta.40.md) (`STH_lembatta.40`)

## Flags set by this event

`lembatta_sable_moon_digsite_discovered`, `lembatta_site_sable_moon_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
