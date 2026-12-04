# Incoming Transmission

- **Type:** Event
- **ID:** `observation.110`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.110](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `observation_events.txt`

## Description

Spirits protect me! You look like our Holy Savior, yet the differences are telling. \[missing_scientist.GetHeSheCap\] spoke of demons who would mimic \[missing_scientist.GetHimHerCap\] appearance, and that might one day descend from the heavens to steal \[missing_scientist.GetHimHerCap\] away. The prophecy came true, and there is no doubt in my mind that it was your doing.

Where is our Holy Savior, wretched creature? I demand \[missing_scientist.GetHimHerCap\] immediate release!

## Trigger Conditions

The event can only fire if:

- Country flag *"extracted_holy_savior"* is set
- *@event_target = true*
- `pre_ftl_country = true`
- **Target "pre ftl country":**
  - Country flag *"extraction_teched_up"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"extracted_holy_savior"*
- *@event_target = true*
- `pre_ftl_country = true`
- **Target "pre ftl country":**
  - Remove country flag *"extraction_teched_up"*

## Options (4)

1. Your 'Holy Savior' was an alien scientist.
2. \[missing_scientist.GetHeSheCap\] was executed for \[missing_scientist.GetHisHer\] crimes against your people.
3. \[missing_scientist.GetHeSheCap\] will remain in prison for \[missing_scientist.GetHisHer\] breaking the laws of our people.
4. Very well. \[missing_scientist.GetHeSheCap\] will be released into your custody.

## Option 1 of 4: Your 'Holy Savior' was an alien scientist.

Button text key: `observation.110.a`

### Effects

- **Response text:** Cease thy blasphemy! Slandering the name of the Holy Savior is an unforgivable sin, and punishable by death. It is only through \[missing_scientist.GetHisHerCap\] sacred implements that our civilization managed to achieve all that it has. I will forgive your trespass, so long as you return the Holy Savior to us.
- *Dialog only - no gameplay effects*

## Option 2 of 4: \[missing_scientist.GetHeSheCap\] was executed for \[missing_scientist.GetHisHer\] crimes against your people.

Button text key: `observation.110.b`

### Effects

- **Response text:** Murderers. Vile, treacherous demons. Mark my words: this crime will not go unpunished. Though it may take a thousand years, my people will see your demonic empire ground to dust.

## Option 3 of 4: \[missing_scientist.GetHeSheCap\] will remain in prison for \[missing_scientist.GetHisHer\] breaking the laws of our people.

Button text key: `STH_observation.110.d`

### Effects

- **Response text:** Monsters!! Mark my words: this crime against freedom will not go unpunished. Though it may take a thousand years, my people will see your demonic empire ground to dust.

## Option 4 of 4: Very well. \[missing_scientist.GetHeSheCap\] will be released into your custody.

Button text key: `observation.110.c`

### Effects

- **Response text:** May the Holy Savior forgive your crimes, demon. Perhaps there is hope for you yet.
- ***Behind the scenes:***
  - Trigger event [observation.111](https://www.stnewhorizons.org/ai/events/observation.111.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`)

## Triggered By (1)

Events that fire this event:

- [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`) - via option 1 "This is why we have a directive of noninterference."

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`) - from option 4

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
