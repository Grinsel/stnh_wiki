# Purge

- **Type:** Event
- **ID:** `STH_site_iconia_probe.5`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.5](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_iconia_probe.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Purge (text key `STH_site_iconia_probe.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianProbe` ([image](https://www.stnewhorizons.org/pictures/iconianProbe.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

With the information taken from the facility on the surface, a potential cure has been developed where shutting down the entire computer core for a time may allow the anti virus to purge the virus from the systems of the \[Root.GetName\] without allowing it to return.

The steps must be taken carefully, lest the virus discover the plan and hide itself away.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_site_iconia_probe.5.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Randomly choose one of:**
      - **10:**
        - Trigger event [STH_site_iconia_probe.6](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.6.md) after 360 days (random delay up to 90 days)
      - **10:**
        - Trigger event [STH_site_iconia_probe.7](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.7.md) after 360 days (random delay up to 90 days)
      - **10:**
        - Trigger event [STH_site_iconia_probe.8](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.8.md) after 360 days (random delay up to 90 days)

### Triggers events

- [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.6.md) (`STH_site_iconia_probe.6`)
- [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.7.md) (`STH_site_iconia_probe.7`)
- [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.8.md) (`STH_site_iconia_probe.8`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (3)

Events this event fires:

- [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.6.md) (`STH_site_iconia_probe.6`) - from option 1
- [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.7.md) (`STH_site_iconia_probe.7`) - from option 1
- [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.8.md) (`STH_site_iconia_probe.8`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Purge](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.5.md) (`STH_site_iconia_probe.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Purge](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.5.md) (`STH_site_iconia_probe.5`) <- **this event**
- depth 1: [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.6.md) (`STH_site_iconia_probe.6`)
- depth 1: [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.7.md) (`STH_site_iconia_probe.7`)
- depth 1: [Iconian Virus Eradicated](https://www.stnewhorizons.org/ai/events/STH_site_iconia_probe.8.md) (`STH_site_iconia_probe.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
