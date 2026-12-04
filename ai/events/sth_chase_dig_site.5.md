# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.5`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.5](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Root.Leader.GetName\] and their away team beam back to the ship, as the warp signatures form into science vessels from neighbouring empires.

Opening hailing frequencies between the nearby vessels, a brief discussion begins where each vessel brings reports similar findings. Whether it will lead to a weapon of mass destruction, a great genetic breakthrough or just a mere curiosity.

A stalemate ensues, where no party is willing to trade information - but if the chase is to continue, then everyone must provide their own information to form a clearer picture. \[Root.Leader.GetName\] begins the negotiations...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (3)

1. Take research for self.
2. Share research freely.
3. Open fire and get a head start.

## Option 1 of 3: Take research for self.

Button text key: `sth_chase_dig_site.5.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.6](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) after 7 days

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`)

## Option 2 of 3: Share research freely.

Button text key: `sth_chase_dig_site.5.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.6](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) after 7 days
- **Every Playable Country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
  - Apply opinion modifier *"triggered_the_chase_assisted"* towards ROOT -> Owner

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`)

## Option 3 of 3: Open fire and get a head start.

Button text key: `sth_chase_dig_site.5.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of the following:**
    - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.6](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) after 7 days
- **Every Playable Country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
  - Apply opinion modifier *"triggered_the_chase_sabotage"* towards ROOT -> Owner

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.5.md) (`sth_chase_dig_site.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.5.md) (`sth_chase_dig_site.5`) <- **this event**
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.6.md) (`sth_chase_dig_site.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
