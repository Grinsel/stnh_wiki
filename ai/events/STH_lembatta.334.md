# Accord Construction Delayed

- **Type:** Event
- **ID:** `STH_lembatta.334`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.334](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.334)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Accord Construction Delayed (text key `STH_lembatta.334.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The construction vessel assigned to the Veil Relay was lost before the listening post could be completed. The Accord has kept the site surveyed and the project is ready to be reassigned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"lembatta_accord_listening_post_unlocked"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Veil Relay
    - **Enable special project:**
      - Name: Construct an Accord Listening Post
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_accord_listening_post_unlocked"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Flags set by this event

`lembatta_accord_listening_post_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
