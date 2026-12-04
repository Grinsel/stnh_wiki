# Sleeping Dogs

- **Type:** Event
- **ID:** `STH_sleepingDogs_event.1`
- **Listed in:** [Events > STH_sleepingDogs_event](https://www.stnewhorizons.org/ai/events/groups/sth-sleepingdogs-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sleepingDogs_event&selectedEvent=STH_sleepingDogs_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_sleepingDogs_event&selectedEvent=STH_sleepingDogs_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_sleepingDogs_event` (faction: generic, category: anomaly, 1 events)
- **Title:** Sleeping Dogs (text key `STH_sleepingDogs_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_sleepingDogs` ([image](https://www.stnewhorizons.org/pictures/sleepingDogs.webp))
- **Source file:** `STH_anomaly_sleepingDogs.txt`

## Description

After launching a shuttle to investigate, Captain \[Root.GetLeaderName\] and a small team from the \[Root.GetFleetName\] have determined that the crew of the damaged vessel have fallen victim to a neurotoxin harmless to the members of the away team, while leaving the aliens unconscious but alive.

Captain \[Root.GetLeaderName\] has successfully hacked into the central computer and determined the toxin was picked up by the aliens after raiding a nearby star system.

While looking to repair the ship's Engines in order to lift the vessel from \[From.GetName\]'s gravity well, Captain \[Root.GetLeaderName\] was attacked by one of the alien vessel's crew - a female - apparently unaffected by the neurotoxin.

A fight ensues and Captain \[Root.GetLeaderName\] is injured. The alien contacts the \[Root.GetFleetName\] with a list of demands including repairs to the ship and substantial material compensation. She threatens to kill Captain \[Root.GetLeaderName\] if her demands aren't met shortly.

## Options (3)

1. Accept the demands.
2. \[Root.GetLeaderName\] is expendable. Starve them out.
3. We WILL be respected. Destroy the vessel.

## Option 1 of 3: Accept the demands.

Button text key: `STH_sleepingDogs_event.1.a`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - Gain Influence -50, Unity +25

## Option 2 of 3: \[Root.GetLeaderName\] is expendable. Starve them out.

Button text key: `STH_sleepingDogs_event.1.b`

### Effects

- **Kill leader:**
  - Show Notification: **no**
- **The owner:**
  - Gain Unity -25, Influence +50

## Option 3 of 3: We WILL be respected. Destroy the vessel.

Button text key: `STH_sleepingDogs_event.1.c`

### Effects

- **Kill leader:**
  - Show Notification: **no**
- **The owner:**
  - Gain Influence +25, Unity +100

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
