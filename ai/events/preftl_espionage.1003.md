# Incoming Transmission

- **Type:** Event
- **ID:** `preftl_espionage.1003`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1003](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Any attempt to track this transmission is futile. You know me as Spymaster \[rogue_agent_spymaster.GetName\]. Until recently, I was a willing participant in the criminal infiltration program taking place as we speak on \[rogue_agent_planet.GetName\].

No longer. I have come to appreciate \[rogue_agent_country.GetAdj\] culture in a way I never imagined possible, and I will not aid in its subversion.

I rescind my citizenship in the \[Root.GetName\]. I no longer consider myself \[Root.Owner.GetSpeciesName\].

## Options (3)

1. You are not well... you need help.
2. You would throw everything away for a \[rogue_agent_country.GetSpeciesName\]?
3. We will hunt you down.

## Option 1 of 3: You are not well... you need help.

Button text key: `observation.3104.a`

### Effects

- **Response text:** I've had all the help I want from you. There will come a day when I am made to account for all the crimes I have committed on \[rogue_agent_planet.GetName\] in your name. I will do everything in my power to ensure that you and all of my former colleagues stand right there beside me when judgment falls.
- *Dialog only - no gameplay effects*

## Option 2 of 3: You would throw everything away for a \[rogue_agent_country.GetSpeciesName\]?

Button text key: `observation.3104.b`

### Effects

- **Response text:** Throw what away? What did I have exactly? I was an impostor, wearing an alien skin I had no right to. I'll never forget the horror on my love's face when I told the truth - and the understanding that followed. That day I promised my love - and myself - that I would earn the right to look like a \[rogue_agent_country.GetSpeciesName\].
- *Dialog only - no gameplay effects*

## Option 3 of 3: We will hunt you down.

Button text key: `observation.3104.c`

### Effects

- **Response text:** I am sure you will try. Know that I am prepared to kill to protect myself and my beloved, and that I was trained by some of the finest martial instructors on \[rogue_agent_planet.GetName\]. Heed my advise instead - leave \[rogue_agent_country.GetName\] alone. Dismantle your Observation Post and forge your evil star empire out of the \[rogue_agent_planet.GetBloodType\] and tears of some other unfortunate species.
- ***Behind the scenes:***
  - Trigger event [preftl_espionage.1005](https://www.stnewhorizons.org/ai/events/preftl_espionage.1005.md) after 1 days (random delay up to 1800 days)
  - Trigger event [preftl_espionage.1006](https://www.stnewhorizons.org/ai/events/preftl_espionage.1006.md) after 1 days (random delay up to 1800 days)
  - Trigger event [preftl_espionage.1007](https://www.stnewhorizons.org/ai/events/preftl_espionage.1007.md) after 1 days (random delay up to 1800 days)
  - Trigger event [preftl_espionage.1010](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) after 300 days (random delay up to 1500 days)

### Triggers events

- [\[rogue_agent_planet.GetName\]: Operatives Hunted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1005.md) (`preftl_espionage.1005`)
- [\[rogue_agent_planet.GetName\]: Media Witch Hunt](https://www.stnewhorizons.org/ai/events/preftl_espionage.1006.md) (`preftl_espionage.1006`)
- [\[rogue_agent_planet.GetName\]: Mass Arrests](https://www.stnewhorizons.org/ai/events/preftl_espionage.1007.md) (`preftl_espionage.1007`)
- [\[rogue_agent_planet.GetName\]: Rogue Agent Sighted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) (`preftl_espionage.1010`)

## Triggered By (1)

Events that fire this event:

- [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`) - via option 1 "On screen."

## Triggers (4)

Events this event fires:

- [\[rogue_agent_planet.GetName\]: Operatives Hunted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1005.md) (`preftl_espionage.1005`) - from option 3
- [\[rogue_agent_planet.GetName\]: Media Witch Hunt](https://www.stnewhorizons.org/ai/events/preftl_espionage.1006.md) (`preftl_espionage.1006`) - from option 3
- [\[rogue_agent_planet.GetName\]: Mass Arrests](https://www.stnewhorizons.org/ai/events/preftl_espionage.1007.md) (`preftl_espionage.1007`) - from option 3
- [\[rogue_agent_planet.GetName\]: Rogue Agent Sighted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) (`preftl_espionage.1010`) - from option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`)
- depth 3: [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`)
- depth 4: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
