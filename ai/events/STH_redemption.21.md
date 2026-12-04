# The Klingon Succession Crisis

- **Type:** Event
- **ID:** `STH_redemption.21`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.21](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The Klingon Succession Crisis (text key `STH_redemption.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Greetings \[Root.GetRulerName\] from the United Federation of Planets, I am \[ufp_leader.GetName\] and I am here to answer the call for assistance from the Klingon High Council.

As requested my Chief Medical Officer has looked at your medical report and can confirm that the Veridium Six poisoning will soon take your life, our understanding is that two rival leaders stand ready to challenge for the leadership of the Empire. Gowron offers a stable option, whilst Duras desires power above all else. One of these is likely to have taken their desire to lead the empire to treacherous levels, we will attempt to judge who the culprit is.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Leader flag *"jeanlucPicard"* is set
      - **Modifier:**
        - `factor = 10`
        - Leader flag *"willriker"* is set
      - **Modifier:**
        - `factor = 10`
        - Leader flag *"worfLeader"* is set
      - **Modifier:**
        - `factor = 5`
        - Is Hero: **yes**
    - Remember this as target *"ufp_leader"*

## Options (5)

1. We suspect foul play, do you?
2. Why did you reach out to us?
3. Who is Gowron?
4. Who is Duras?
5. We must think on this decision.

## Option 1 of 5: We suspect foul play, do you?

Button text key: `STH_redemption.21.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Of course, how else would so much Veridium Six make its way into my bloodwine? It is clear someone has there own desires for the throne of the Empire and need me out of the way.

## Option 2 of 5: Why did you reach out to us?

Button text key: `STH_redemption.21.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** I need a neutral party who I can trust, and I trust very few people within the Empire now.

## Option 3 of 5: Who is Gowron?

Button text key: `STH_redemption.20.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Gowron, son of M'Rel, is ambitious, greedy, and has long-eyed power, but he respect our alliance and has no desire for war. There is honour in the house of Gowron.

## Option 4 of 5: Who is Duras?

Button text key: `STH_redemption.20.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Duras comes from a ancient and noble House, he carries the loyalty of many of the elite families. He would do anything to claim power and would see the empire go to war to achieve those personal goals.

## Option 5 of 5: We must think on this decision.

Button text key: `STH_redemption.20.e`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_redemption.22](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md)

### Triggers events

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`)

## Triggers (1)

Events this event fires:

- [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`) - from option 5

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [Explosion Rocks the Chamber!](https://www.stnewhorizons.org/ai/events/STH_redemption.24.md) (`STH_redemption.24`)
- depth 3: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.22.md) (`STH_redemption.22`)
- depth 4: [The Klingon Succession Crisis](https://www.stnewhorizons.org/ai/events/STH_redemption.21.md) (`STH_redemption.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
