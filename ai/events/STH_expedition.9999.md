# Star Cluster Expeditions

- **Type:** Event
- **ID:** `STH_expedition.9999`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.9999](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.9999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Star Cluster Expeditions (text key `STH_expedition.9999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_StarCluster` ([image](https://www.stnewhorizons.org/pictures/star_cluster.webp))
- **Source file:** `STH_expedition_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Lembatta Cluster is a stellar cluster located near the border between the United Federation of Planets and the Klingon Empire, consisted mainly of large, old red giants, giving the Cluster its distinctive red colour.

The cluster emits high levels of radiation, which would normally make travel across the cluster impossible, however our science and expeditionary teams believe that we have sufficent technology levels to safely explore the cluster.

## Description variant 2 of 2

The Lembatta Cluster is a stellar cluster located near the border between the United Federation of Planets and the Klingon Empire, consisted mainly of large, old red giants, giving the Cluster its distinctive red colour.

The cluster emits high levels of radiation, which our science teams inform us is currently too dangerous for our ships to travel through, recommending at least level 4 warp technology.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Any one of:**
    - **All of:**
      - Star flag *"lembatta_cluster"* is set
      - **The root scope:**
        - **Not:** Country flag *"discovered_the_lembatta_cluster"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Depending on:**
    - Trigger: Has Star Flag
    - **Lembatta Cluster:**
      - **The root scope:**
        - Set country flag *"discovered_the_lembatta_cluster"*

## Options (3)

1. Begin Lembatta Exploration.
2. We will return to the Lembatta later.
3. Now is not the time.

## Option 1 of 3: Begin Lembatta Exploration.

Button text key: `STH_expedition.9999.a`

### Requires

The option can only be picked if:

- Has Lembatta Cluster Access: **yes**

### Shows if

The option is only shown if:

- **The source:**
  - Star flag *"lembatta_cluster"* is set

### Effects

- **The source:**
  - **Random System Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Cluster Gateway
    - Remember this as target *"lembatta_cluster_gateway"*
- Set country flag *"lembatta_expedition_project_offered"*
- **Enable special project:**
  - Name: Lembatta Cluster Expedition
  - Location: Event Target:Lembatta Cluster Gateway
  - Owner: Root

### Flags set

`lembatta_expedition_project_offered`

## Option 2 of 3: We will return to the Lembatta later.

Button text key: `STH_expedition.9999.b`

### Requires

The option can only be picked if:

- Has Lembatta Cluster Access: **no**

### Shows if

The option is only shown if:

- **The source:**
  - Star flag *"lembatta_cluster"* is set

## Option 3 of 3: Now is not the time.

Button text key: `STH_expedition.9999.z`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_system_first_visited`

## Flags set by this event

`discovered_the_lembatta_cluster`, `lembatta_expedition_project_offered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
