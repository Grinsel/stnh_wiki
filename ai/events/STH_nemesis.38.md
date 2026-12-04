# Nemesis

- **Type:** Event
- **ID:** `STH_nemesis.38`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.38](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.38)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Nemesis (text key `STH_nemesis.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Greetings \[nemesis_leader.GetName\], I hope you'll forgive the darkness. ...We're not comfortable in the light, please let me introduce myself ... I am Shinzon of Remus, proud leader of the Reman people. You may ask what we seek & I say unity, Captain! ...Tearing down the walls between us to recognise that we are one. ...I'm talking of the thing that makes us the same. ...Peace. We want peace. ...Right now, you're thinking this all sounds too good to be true? But you're also thinking that the chance of peace is too promising to ignore. ...Am I right?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Shinzon
    - Gender: Male
    - +4 Skill
    - +27 Set Age
    - **Traits:**
      - Trait: Fleeting
      - Trait: Unyielding
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"shinzon"*
      - Set leader flag *"shinzon_rebel_leader"*
      - Change Leader Portrait: CharShinzon
- **The newly created leader:**
  - Set leader flag *"shinzon_rebel_leader"*
  - Remember this as target *"shinzon_rebel_leader"*

## Options (8)

1. You are doing this for the Remans?
2. How many Romulans died for your freedom?
3. How did you end up on Remus?
4. What is a human doing leading the Romulan Empire?
5. How can you be me?
6. What is it you want from me?
7. What do you want between our two worlds?
8. We must think about all that has been said here.

## Option 1 of 8: You are doing this for the Remans?

Button text key: `STH_nemesis.38.a`

### Effects

- **Response text:** That is the single thought behind everything I have done. From building the Scimitar at a secret base to assembling my army. Finally coming to Romulus in force. I knew they would never give us our freedom. I would have to take it!
- *Dialog only - no gameplay effects*

## Option 2 of 8: How many Romulans died for your freedom?

Button text key: `STH_nemesis.38.b`

### Effects

- **Response text:** Too many. But the point is finally the Empire is realising there is a better way. And that way is peace. ...You don't trust me.
- *Dialog only - no gameplay effects*

## Option 3 of 8: How did you end up on Remus?

Button text key: `STH_nemesis.38.ufp`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** They sent me to Remus to die. How could a mere human survive the Dilithium mines? In those terrible depths lived only the damned. Together with the Reman slaves I was condemned to an existence of unceasing labour and starvation under the brutal heel of the Romulan guards. Only the very strongest had any hope of survival when I was taken in by the Reman who would become my Viceroy.
- *Dialog only - no gameplay effects*

## Option 4 of 8: What is a human doing leading the Romulan Empire?

Button text key: `STH_nemesis.38.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** There was a plan to replace one of Starfleet's top captains giving the Tal Shiar access to Earth's innermost secrets, however the plan was scrapped and I was sent to the mines of Remus to die. But my Reman brothers saved me and now I am here to repay their kindness.
- *Dialog only - no gameplay effects*

## Option 5 of 8: How can you be me?

Button text key: `STH_nemesis.38.d`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Leading a diplomatic mission**
  - Leader flag *"jeanlucPicard"* is set

### Effects

- **Response text:** The Romulans had somehow gained possession of your DNA and I had been created, and when I was ready they were going to replace you with me. The plan was to put a Romulan agent at the heart of Starfleet and it was a bold plan, but as happens frequently here on Romulus, a new government came to power. They decided to abandon the plan. They were afraid that I might be discovered and that it would lead to war and so I was abandoned.
- *Dialog only - no gameplay effects*

## Option 6 of 8: What is it you want from me?

Button text key: `STH_nemesis.38.e`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Leading a diplomatic mission**
  - Leader flag *"jeanlucPicard"* is set

### Effects

- **Response text:** All I have are my personal feelings. I want to know what it means to be human. The Remans have given me a future. You can tell me about my past.
- *Dialog only - no gameplay effects*

## Option 7 of 8: What do you want between our two worlds?

Button text key: `STH_nemesis.38.f`

### Effects

- **Response text:** There is a better way for a future between us and that way is peace.
- *Dialog only - no gameplay effects*

## Option 8 of 8: We must think about all that has been said here.

Button text key: `STH_nemesis.38.g`

### Effects

- **Response text:** Understood, please take some time to reflect on what has been said here.
- Trigger event [STH_nemesis.39](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) after 3 days

### Triggers events

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`)

## Triggered By (1)

Events that fire this event:

- [Out of the Shadows](https://www.stnewhorizons.org/ai/events/STH_nemesis.37.md) (`STH_nemesis.37`) - via option 1 "Answer the hail."

## Triggers (1)

Events this event fires:

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`) - from option 8

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`)
- depth 1: [Out of the Shadows](https://www.stnewhorizons.org/ai/events/STH_nemesis.37.md) (`STH_nemesis.37`)
- depth 2: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`) <- **this event**
- depth 3: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`)
- depth 4: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`)
- depth 5: [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`)
- depth 5: [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`)

## Flags set by this event

`shinzon`, `shinzon_rebel_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
