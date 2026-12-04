# The Chase

- **Type:** Event
- **ID:** `sth_chase_dig_site.25`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.25](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_chase_dig_site.25)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** The Chase (text key `sth_chase_dig_site.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theChase` ([image](https://www.stnewhorizons.org/pictures/theChase.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

As soon as the final door is breached the defenses fall quiet, as \[Root.Leader.GetName\] enters the command center in the facility. The mummified remains of a humanoid lie in the center of the chamber, and upon scanning the body, \[Root.Leader.GetName\] appears to activate another holographic message.

It springs to life and a feminine voice begins 'You're wondering who we are, why we have done this, how it has come that I stand before you, the image of a being from so long ago. Life evolved on my planet before all others in this part of the galaxy. We left our world, explored the stars, and found none like ourselves. Our civilisation thrived for ages, but what is the life of one race, compared to the vast stretches of cosmic time? We knew that one day we would be gone, that nothing of us would survive. So, we left you. Our scientists seeded the primordial oceans of many worlds, where life was in its infancy. The seed codes directed your evolution toward a physical form resembling ours. This body you see before you, which is, of course, shaped as yours is shaped, for you are the end result. The seed codes also contained this message, which we scattered in fragments on many different worlds. It was our hope that you would have to come together in fellowship and companionship to hear this message. And if you can see and hear me, our hope has been fulfilled. You are a monument, not to our greatness, but to our existence. That was our wish, that you too would know life, and would keep alive our memory. There is something of us in each of you, and so, something of you in each other. Remember us.'

The message ceases and with that final message the facility begins to power down, leaving \[Root.Leader.GetName\] and their away team alone in the darkness, pondering the meaning of the message.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (4)

1. Keep data to ourselves.
2. We should share this data freely.
3. This is nonsense. We are the superior race.
4. We could weaponise this information.

## Option 1 of 4: Keep data to ourselves.

Button text key: `sth_chase_dig_site.25.a`

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.26](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.26.md) after 3 days

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.26.md) (`sth_chase_dig_site.26`)

## Option 2 of 4: We should share this data freely.

Button text key: `sth_chase_dig_site.25.b`

### Requires

The option can only be picked if:

- **The owner:**
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.27](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.27.md) after 3 days

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.27.md) (`sth_chase_dig_site.27`)

## Option 3 of 4: This is nonsense. We are the superior race.

Button text key: `sth_chase_dig_site.25.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.28](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.28.md) after 3 days

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.28.md) (`sth_chase_dig_site.28`)

## Option 4 of 4: We could weaponise this information.

Button text key: `sth_chase_dig_site.25.d`

### Requires

The option can only be picked if:

- **The owner:**
  - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Society Research
  - Trigger event [sth_chase_dig_site.29](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.29.md) after 3 days

### Triggers events

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.29.md) (`sth_chase_dig_site.29`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (4)

Events this event fires:

- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.26.md) (`sth_chase_dig_site.26`) - from option 1
- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.27.md) (`sth_chase_dig_site.27`) - from option 2
- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.28.md) (`sth_chase_dig_site.28`) - from option 3
- [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.29.md) (`sth_chase_dig_site.29`) - from option 4

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.25.md) (`sth_chase_dig_site.25`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.25.md) (`sth_chase_dig_site.25`) <- **this event**
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.26.md) (`sth_chase_dig_site.26`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.27.md) (`sth_chase_dig_site.27`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.28.md) (`sth_chase_dig_site.28`)
- depth 1: [The Chase](https://www.stnewhorizons.org/ai/events/sth_chase_dig_site.29.md) (`sth_chase_dig_site.29`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
