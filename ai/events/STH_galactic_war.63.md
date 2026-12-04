# Incoming Message from Q'onoS

- **Type:** Event
- **ID:** `STH_galactic_war.63`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.63](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.63)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Incoming Message from Q'onoS (text key `STH_galactic_war.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Greetings honoured ally from your friends in the Klingon Empire. Today we declared war on the Cardassian Union in a bid to purge their empire of the honourless shapeshifters from The Dominion. We invite you to share in the glory of this conquest so that we can share a bottle of blood wine on Cardassian soil. Will you join us?

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"cardassian_union"* is set
  - Is the same as Target "klingon empire"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"war_ally_target"*
- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as Target "klingon empire"
    - **Any War Participant:**
      - Country flag *"cardassian_union"* is set
  - Remember this globally as target *"kdf_card_war"*

## Options (3)

1. Why should we believe you?
2. We will join you in the war.
3. We will not join you in war.

## Option 1 of 3: Why should we believe you?

Button text key: `STH_galactic_war.63.a`

### Effects

- **Response text:** One of our renown Generals was able to obtain blood samples from their leaders which clearly shows they are founders.

## Option 2 of 3: We will join you in the war.

Button text key: `STH_galactic_war.63.b`

### Effects

- **Join War On Side:**
  - War: Event Target:Kdf Card War
  - Side: Event Target:Klingon Empire
- **Add Trust:**
  - `amount = 100`
  - Who: Event Target:Klingon Empire
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "war ally target"
      - **None of these:**
        - Is the same as Target "klingon empire"
        - Is the same as Target "war ally target"
    - Trigger event [STH_galactic_war.64](https://www.stnewhorizons.org/ai/events/STH_galactic_war.64.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Ally joins the War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.64.md) (`STH_galactic_war.64`)

## Option 3 of 3: We will not join you in war.

Button text key: `STH_galactic_war.63.c`

### Effects

- **Response text:** One of our renown Generals was able to obtain blood samples from their leaders which clearly shows they are founders.
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_galactic_war.59](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) after 4 days
  - Apply opinion modifier *"opinion_abandoned"* towards Target "war ally target"

### Triggers events

- [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`)

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_war.61`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.61.md) - via its own effects (not a specific option)
- [Call ally to war](https://www.stnewhorizons.org/ai/events/STH_galactic_war.62.md) (`STH_galactic_war.62`) - via option 1 "\[war_ally_choice_1.GetName\].", option 2 "\[war_ally_choice_2.GetName\].", option 3 "\[war_ally_choice_3.GetName\].", option 4 "\[war_ally_choice_4.GetName\].", option 5 "\[war_ally_choice_5.GetName\]."

## Triggers (2)

Events this event fires:

- [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`) - from option 3
- [Ally joins the War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.64.md) (`STH_galactic_war.64`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 22.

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
- depth 20: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.52.md) (`STH_galactic_war.52`)
- depth 21: [Cardassia rejects our demands](https://www.stnewhorizons.org/ai/events/STH_galactic_war.59.md) (`STH_galactic_war.59`)
- depth 22: [Incoming Message from Q'onoS](https://www.stnewhorizons.org/ai/events/STH_galactic_war.63.md) (`STH_galactic_war.63`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
