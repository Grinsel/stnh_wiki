# The Relay's Unfinished Work

- **Type:** Event
- **ID:** `STH_lembatta.328`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.328](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.328)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Relay's Unfinished Work (text key `STH_lembatta.328.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The Veil Relay emits a short maintenance burst using a protocol added after the Accord was signed. Its outer systems can support a limited listening post without touching the quarantine network. A construction crew could make the installation permanent, or the patrol can simply copy the records and move on.

## Options (2)

1. Authorise construction of an Accord listening post.
2. Archive the relay records without reopening the channel.

## Option 1 of 2: Authorise construction of an Accord listening post.

Button text key: `STH_lembatta.328.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Country flag *"lembatta_accord_listening_post_unlocked"* is set

### Effects

- **The owner:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Veil Relay
    - **Enable special project:**
      - Name: Construct an Accord Listening Post
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_accord_listening_post_unlocked"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +100 Add Experience

### Flags set

`lembatta_accord_listening_post_unlocked`

## Option 2 of 2: Archive the relay records without reopening the channel.

Button text key: `STH_lembatta.328.b`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"lembatta_accord_patrol_leader"* is set
    - +75 Add Experience

## Flags set by this event

`lembatta_accord_listening_post_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
