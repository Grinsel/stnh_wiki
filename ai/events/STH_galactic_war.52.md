# Incoming Message from Q'onoS

- **Type:** Event
- **ID:** `STH_galactic_war.52`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.52](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Incoming Message from Q'onoS (text key `STH_galactic_war.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

I am \[klingon_empire.ruler.GetName\] of the Klingon Empire and this will be your one and only warning, we know that your government has been infiltrated and you are led by Changeling imposters. Your efforts to invade the Alpha and Beta quadrants will end in your destruction at the hands of the mighty Klingon Empire.

This is your only warning, hand your leaders over for execution and we may yet spare the lives of your civilians and innocents.

## Options (3)

1. What are you Klingon fools on about?
2. You'll have to take them by force!
3. Turn over the leaders in question.

## Option 1 of 3: What are you Klingon fools on about?

Button text key: `STH_galactic_war.52.a`

### Effects

- **Response text:** The blood never lies and we have evidence that you are being led by those foul shapeless creatures from the Delta Quadrant.

## Option 2 of 3: You'll have to take them by force!

Button text key: `STH_galactic_war.52.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_galactic_war.59](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) after 4 days
  - Apply opinion modifier *"opinion_very_concerned"* towards Target "cardassian union"
- **Add Trust:**
  - `amount = -100`
  - Who: Event Target:Klingon Empire
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "cardassian union"
      - **None of these:**
        - Is the same as Target "cardassian union"
    - Trigger event [STH_galactic_war.54](https://www.stnewhorizons.org/ai/events/STH_galactic_war.54.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Cardassia defies the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_galactic_war.54.md) (`STH_galactic_war.54`)
- [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`)

## Option 3 of 3: Turn over the leaders in question.

Button text key: `STH_galactic_war.52.c`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Official
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Is Military Leader: **yes**
  - **Kill leader:**
    - Show Notification: **yes**
- **Add Casus Belli:**
  - Type: Cb Humiliation
  - Who: Event Target:Klingon Empire
  - `days = 400`
- ***Behind the scenes:***
  - Set country flag *"klingon_cardassian_war_defeat"*
  - Trigger event [STH_cardassian_story.0](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md) after 900 days (random delay up to 30 days)
  - **For every country:**
    - **Where:**
      - Has communications with Target "cardassian union"
      - **None of these:**
        - Is the same as Target "cardassian union"
    - Trigger event [STH_galactic_war.53](https://www.stnewhorizons.org/ai/events/STH_galactic_war.53.md)
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_galactic_war.58](https://www.stnewhorizons.org/ai/events/STH_galactic_war.58.md) after 4 days

### Triggers events

- [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md)
- [Cardassia executes its leaders](https://www.stnewhorizons.org/ai/events/STH_galactic_war.53.md) (`STH_galactic_war.53`)
- [Cardassia Caves to our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.58.md) (`STH_galactic_war.58`)

### Flags set

`klingon_cardassian_war_defeat`

## Triggered By (1)

Events that fire this event:

- [Suspicious Activities within the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_galactic_war.51.md) (`STH_galactic_war.51`) - via option 2 "Demand the Cardassians surrender their leadership."

## Triggers (5)

Events this event fires:

- [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md) - from option 3
- [Cardassia executes its leaders](https://www.stnewhorizons.org/ai/events/STH_galactic_war.53.md) (`STH_galactic_war.53`) - from option 3
- [Cardassia defies the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_galactic_war.54.md) (`STH_galactic_war.54`) - from option 2
- [Cardassia Caves to our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.58.md) (`STH_galactic_war.58`) - from option 3
- [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 20.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`)
- depth 14: [Contact from the Cardassian Union](https://www.stnewhorizons.org/ai/events/STH_dominion_story.224.md) (`STH_dominion_story.224`)
- depth 15: [Contact from The Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.225.md) (`STH_dominion_story.225`)
- depth 16: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.502.md) (`STH_cardassian_story.502`)
- depth 17: [\[From.GetName\] Interests](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.501.md) (`STH_cardassian_story.501`)
- depth 18: [\[Root.Capital.GetName\] Will Rise Again](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.500.md) (`STH_cardassian_story.500`)
- depth 19: [`STH_cardassian_story.0`](https://www.stnewhorizons.org/ai/events/STH_cardassian_story.0.md)
- depth 20: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`) <- **this event**

## Flags set by this event

`klingon_cardassian_war_defeat`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
