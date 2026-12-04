# Disappointing results

- **Type:** Event
- **ID:** `STH_terran_story.203`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.203](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Disappointing results (text key `STH_terran_story.203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_industry` ([image](https://www.stnewhorizons.org/pictures/industry.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

Scientist \[terran_scientist.GetName\] has provided their first report following the ongoing experiments that we sanctioned. The investigation into the Red Matter has not produced significant research breakthroughs has burned through much of our resources, the Imperial scientific community are considering this to be a laughing stock.

To make matters worse the Lead Scientist has noted that there are some strange emissions coming from the site of the experiment, often citing seeing strange 'lightning in space' around the location... very strange.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"terran_vengeance_fail_1"*

## Options (1)

1. What a waste of time.

## Option 1 of 1: What a waste of time.

Button text key: `STH_terran_story.203.a`

### Effects

- **Add Stored Research:**
  - Type: Engineering
  - `amount = -50`
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Leader flag *"terran_scientist"* is set
  - -50 Add Experience
  - Remember this as target *"terran_scientist"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_terran_story.205](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) after 30 days
    - **10:**
      - Trigger event [STH_terran_story.207](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) after 30 days

### Triggers events

- [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`)
- [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`)

## Triggers (2)

Events this event fires:

- [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`) - from option 1
- [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Major scientific breakthrough](https://www.stnewhorizons.org/ai/events/STH_terran_story.202.md) (`STH_terran_story.202`)
- depth 1: [Incoming Transmission from experiment site](https://www.stnewhorizons.org/ai/events/STH_terran_story.205.md) (`STH_terran_story.205`)
- depth 1: [Experiment Complete](https://www.stnewhorizons.org/ai/events/STH_terran_story.207.md) (`STH_terran_story.207`)
- depth 2: [Terran Empire under attack!](https://www.stnewhorizons.org/ai/events/STH_terran_story.206.md) (`STH_terran_story.206`)
- depth 2: [Khan Noonien Singh Takes over the Empire](https://www.stnewhorizons.org/ai/events/STH_terran_story.210.md) (`STH_terran_story.210`)
- depth 2: [Disappointing results](https://www.stnewhorizons.org/ai/events/STH_terran_story.203.md) (`STH_terran_story.203`) <- **this event**

## Flags set by this event

`terran_vengeance_fail_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
