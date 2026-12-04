# theFederation.1501

- **Type:** Event
- **ID:** `theFederation.1501`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1501](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_federation_of_planets"* is set
      - **None of the following:**
        - **For any owned leader where:**
          - Leader flag *"kiranerys"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"kiranerys"* is set
      - Transfer ownership to: Target "united federation of planets"
    - **Random Pool Leader:**
      - **Where:**
        - Leader flag *"kiranerys"* is set
      - Transfer ownership to: Target "united federation of planets"
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_federation_of_planets"* is set
      - **None of the following:**
        - **For any owned leader where:**
          - Leader flag *"rolaren"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"rolaren"* is set
      - Transfer ownership to: Target "united federation of planets"
    - **Random Pool Leader:**
      - **Where:**
        - Leader flag *"rolaren"* is set
      - Transfer ownership to: Target "united federation of planets"
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_federation_of_planets"* is set
      - **None of the following:**
        - **For any owned leader where:**
          - Leader flag *"kaiwinn"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"kaiwinn"* is set
      - Transfer ownership to: Target "united federation of planets"
    - **Random Pool Leader:**
      - **Where:**
        - Leader flag *"kaiwinn"* is set
      - Transfer ownership to: Target "united federation of planets"
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_federation_of_planets"* is set
      - **None of the following:**
        - **For any owned leader where:**
          - Leader flag *"shakaaredon"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"shakaaredon"* is set
      - Transfer ownership to: Target "united federation of planets"
    - **Random Pool Leader:**
      - **Where:**
        - Leader flag *"shakaaredon"* is set
      - Transfer ownership to: Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"garak"* is set
    - Transfer ownership to: Target "united federation of planets"
  - **Random Pool Leader:**
    - **Where:**
      - Leader flag *"garak"* is set
    - Transfer ownership to: Target "united federation of planets"

## Triggered By (2)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`) - via its own effects (not a specific option)
- [`theFederation.1011`](https://www.stnewhorizons.org/ai/events/theFederation.1011.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [`theFederation.1501`](https://www.stnewhorizons.org/ai/events/theFederation.1501.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
