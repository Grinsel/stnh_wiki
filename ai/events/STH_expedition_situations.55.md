# Expedition to Cluster Complete

- **Type:** Event
- **ID:** `STH_expedition_situations.55`
- **Listed in:** [Events > STH_expedition_situations](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-situations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.55](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_situations&selectedEvent=STH_expedition_situations.55)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_expedition_situations` (faction: generic, category: misc, 6 events)
- **Title:** Expedition to Cluster Complete (text key `STH_expedition_situations.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_StarCluster` ([image](https://www.stnewhorizons.org/pictures/star_cluster.webp))
- **Source file:** `STH_expedition_situation_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

With the expedition to the Lembatta Cluster drawing to a close, our ships break orbit under sealed orders. The Ashen Veil has been renewed and the sacrifice of the lost Acheron mission preserved.

The cluster has been charted, but not opened. We return home carrying knowledge, solemn duty, and a warning best left to the highest circles of state.

## Description variant 2 of 5

With the expedition to the Lembatta Cluster drawing to a close, our ships break orbit under sealed orders. The Ashen Veil has been renewed and the sacrifice of the lost Acheron mission preserved.

The Renao have accepted our protection. We now administer the Lembatta system while Onferin remains their autonomous enclave.

## Description variant 3 of 5

With the expedition to the Lembatta Cluster drawing to a close, our crews depart with hold after hold of data, tactical schematics, and repurposed relay code.

The cluster has been charted and the Ashen Veil no longer stands merely as a warning. It is now an instrument we intend to master.

## Description variant 4 of 5

With the expedition to the Lembatta Cluster drawing to a close, our research teams secure the recovered archives and prepare for the long work of unraveling what the Acheron mission died to contain.

The Renao have accepted our protection and our administration of Lembatta, while retaining Onferin as a self-governing enclave.

## Description variant 5 of 5

With the expedition to the Lembatta Cluster drawing to a close, the ships assigned to the survey can begin to pack up their sensor equipment and set a course for home. The final resolution will determine whether the Lembatta system enters our protected sphere or remains a contested prize.

## Options (1)

1. Bring them home.

## Option 1 of 1: Bring them home.

Button text key: `STH_expedition_situations.55.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **For every owned fleet:**
      - **Where:**
        - Fleet flag *"expedition_lembatta_star_cluster_fleet_1"* is set OR Fleet flag *"expedition_lembatta_star_cluster_fleet_2"* is set OR Fleet flag *"expedition_lembatta_star_cluster_fleet_3"* is set OR Fleet flag *"expedition_lembatta_star_cluster_fleet_4"* is set OR Fleet flag *"expedition_lembatta_star_cluster_fleet_5"* is set
      - Set Event Locked: **no**
      - Set Location: Owner.Capital Scope
      - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_1"*
      - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_2"*
      - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_3"*
      - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_4"*
      - Remove fleet flag *"expedition_lembatta_star_cluster_fleet_5"*
      - Remove fleet flag *"lembatta_cluster_expedition"*
      - Remove fleet flag *"lembatta_cluster_5ym_expedition"*
      - **If the following is true:**
        - The leader exists
      - **Then do:**
        - **The leader:**
          - +250 Add Experience
          - Lose trait: **On an Expedition**
          - Remove leader flag *"fleet_expedition_in_system:"*
          - *@root = true*
          - **Target:** true
          - Remove leader flag *"expedition_lembatta_star_cluster_leader_1"*
          - Remove leader flag *"expedition_lembatta_star_cluster_leader_2"*
          - Remove leader flag *"expedition_lembatta_star_cluster_leader_3"*
          - Remove leader flag *"expedition_lembatta_star_cluster_leader_4"*
          - Remove leader flag *"expedition_lembatta_star_cluster_leader_5"*
          - **Randomly choose one of:**
            - **60:**
            - **10:**
              - Gain trait: **First Contact Specialist**
            - **10:**
              - Gain trait: **Revered**
            - **10:**
              - Gain trait: **Adventurous Spirit**
            - **10:**
              - Gain trait: **Resilient**
    - ***Behind the scenes:***
      - **The root scope -> Target:**
        - Set star flag *"explorable_star_cluster_complete:@root.owner"*
    - Set variable *"expedition_ship_count"* = 0
    - Remove country flag *"lembatta_expedition_trained_survey_team"*
    - Remove country flag *"lembatta_expedition_advanced_survey_team"*
    - Set country flag *"lembatta_expedition_situation_completed"*

### Flags set

`explorable_star_cluster_complete:@root.owner`, `lembatta_expedition_situation_completed`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The owner:**
  - **If the following is true:**
    - **The root scope:**
      - Current Situation Approach: Focus on Scientific Interests
  - **Then do:**
    - **Large Scaling Research Reward:**
      - Research Type: Physics Research
    - **Large Scaling Research Reward:**
      - Research Type: Engineering Research
    - **Large Scaling Research Reward:**
      - Research Type: Society Research
    - **If the following is true:**
      - Has valid civic: **Spirit of Exploration**
    - **Then do:**
      - Very Large Scaling Unity Reward: **yes**
  - **Otherwise, if:**
    - **The root scope:**
      - Current Situation Approach: Exploit the Cluster for Profit
  - **Then do:**
    - Large Scaling Latinum Reward: **yes**
    - Large Scaling Alloy Reward: **yes**
    - Large Artifacts Reward: **yes**
  - **Otherwise:**
    - **Medium Scaling Research Reward:**
      - Research Type: Physics Research
    - **Medium Scaling Research Reward:**
      - Research Type: Engineering Research
    - **Medium Scaling Research Reward:**
      - Research Type: Society Research
- Destroy Situation: This

## Flags set by this event

`explorable_star_cluster_complete:@root.owner`, `lembatta_expedition_situation_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
