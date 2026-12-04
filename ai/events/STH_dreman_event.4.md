# Crack the Planet

- **Type:** Event
- **ID:** `STH_dreman_event.4`
- **Listed in:** [Events > STH_dreman_event](https://www.stnewhorizons.org/ai/events/groups/sth-dreman-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dreman_event` (faction: romulan, category: anomaly, 7 events)
- **Title:** Crack the Planet (text key `STH_dreman_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_benev_selec` ([image](https://www.stnewhorizons.org/pictures/benev_selec.webp))
- **Source file:** `STH_anomaly_benev.txt`

## Description

While over time the planet will most likely crack naturally, we cannot wait for it to happen during the next few hundred years. The growth and well-being of our empire requires ever increasing amounts of dilithium and here we are presented with a unique opportunity of getting vast amounts of it relatively easily.

Therefore we must hurry the natural cracking process of the planet and at the same time make sure that the planet will crack in a way that gives us access to the maximum amount of dilithium available.

## Options (1)

1. Ready a military ship.

## Option 1 of 1: Ready a military ship.

Button text key: `STH_dreman_event.4.a`

### Effects

- **Enable special project:**
  - Name: The controlled cracking of the planet Benev Selec
  - Owner: Root
  - Location: Event Target:Drema Benev

## Triggered By (1)

Events that fire this event:

- [A planet on the edge of destruction](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) (`STH_dreman_event.1`) - via option 3 "Crack the planet to gain the Dilithium."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md)
- depth 1: [A planet on the edge of destruction](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) (`STH_dreman_event.1`)
- depth 1: [`STH_dreman_event.7`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.7.md)
- depth 2: [Save the Colony](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) (`STH_dreman_event.3`)
- depth 2: [Crack the Planet](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) (`STH_dreman_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
