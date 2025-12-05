import { defineConfig } from "vocs";

export default defineConfig({
  title: "Circles Rust Docs",
  head: (
    <>
      <meta
        name="description"
        content="Circles protocol docs for the Rust SDK/crates: read-only pathfinding, profiles, queries, and event decoding."
      />
      <meta property="og:title" content="Circles Rust Docs" />
      <meta
        property="og:description"
        content="Rust implementation of the Circles protocol SDK. Read-only today; pathfinding, queries, profiles, events."
      />
    </>
  ),
  sidebar: [
    { text: "Home", link: "/" },
    {
      text: "Overview",
      link: "/overview",
      items: [
        {
          text: "Understanding Personal and Group Currencies",
          link: "/overview/how-it-works",
        },
        {
          text: "Personal Currencies",
          link: "/overview/how-it-works/personal-currency",
        },
        {
          text: "Group Currencies",
          link: "/overview/how-it-works/group-currencies",
        },
        {
          text: "Why Build on Circles?",
          link: "/overview/why-build-on-circles",
        },
        {
          text: "Circles Architecture",
          link: "/overview/circles-architecture",
        },
      ],
    },
    {
      text: "Circles SDK",
      link: "/circles-sdk",
      items: [
        {
          text: "The Circles Stack",
          link: "/circles-sdk/the-circles-protocol",
        },
        { text: "SDK Overview", link: "/circles-sdk/circles-sdk-overview" },
        {
          text: "Quickstart",
          link: "/circles-sdk/getting-started-with-the-sdk",
        },
        { text: "Setting Profiles", link: "/circles-sdk/circles-profiles" },
        {
          text: "Avatars",
          link: "/circles-sdk/circles-avatars",
          items: [
            {
              text: "Personal / Human",
              link: "/circles-sdk/circles-avatars/personal-human-avatars",
              items: [
                {
                  text: "Inviting & Accepting",
                  link: "/circles-sdk/circles-avatars/personal-human-avatars/inviting-and-accepting-human-avatars",
                },
                {
                  text: "Mint Personal Tokens",
                  link: "/circles-sdk/circles-avatars/personal-human-avatars/mint-personal-tokens",
                },
                {
                  text: "Fetch Profile",
                  link: "/circles-sdk/circles-avatars/personal-human-avatars/handle-profile-of-an-avatar",
                },
                {
                  text: "Manage Trust",
                  link: "/circles-sdk/circles-avatars/personal-human-avatars/manage-trust-connections",
                },
                {
                  text: "Get Token Balances",
                  link: "/circles-sdk/circles-avatars/personal-human-avatars/get-token-balances-of-an-avatar",
                },
                {
                  text: "Transfer Tokens",
                  link: "/circles-sdk/circles-avatars/personal-human-avatars/transfer-personal-circles-tokens-to-different-avatar",
                },
              ],
            },
            {
              text: "Group Avatars",
              link: "/circles-sdk/circles-avatars/group-avatars",
              items: [
                {
                  text: "Create Base Groups",
                  link: "/circles-sdk/circles-avatars/group-avatars/create-base-groups-for-your-community",
                },
                {
                  text: "Mint Group Tokens",
                  link: "/circles-sdk/circles-avatars/group-avatars/mint-group-tokens",
                },
                {
                  text: "Managing Group Invites",
                  link: "/circles-sdk/circles-avatars/group-avatars/managing-group-invites",
                },
                {
                  text: "Find Groups & Memberships",
                  link: "/circles-sdk/circles-avatars/group-avatars/find-groups-and-memberships",
                },
                {
                  text: "Total Supply of Group Tokens",
                  link: "/circles-sdk/circles-avatars/group-avatars/getting-total-supply-of-group-tokens-available",
                },
              ],
            },
            {
              text: "Organization Avatars",
              link: "/circles-sdk/circles-avatars/organization-avatars",
              items: [
                {
                  text: "Creation of Organizations",
                  link: "/circles-sdk/circles-avatars/organization-avatars/creation-of-organizations",
                },
                {
                  text: "Managing Trust via Org",
                  link: "/circles-sdk/circles-avatars/organization-avatars/managing-trust-connections-via-org-avatar-account",
                },
              ],
            },
          ],
        },
        {
          text: "Wrapping and Unwrapping",
          link: "/circles-sdk/wrapping-and-unwrapping",
        },
        { text: "Pathfinder", link: "/circles-sdk/pathfinder" },
      ],
    },
    {
      text: "Tutorials and Examples",
      link: "/tutorials",
      items: [
        {
          text: "Setting up Circles SDK (Rust Adaptation)",
          link: "/tutorials-and-examples/setting-up-circles-sdk-with-react-and-javascript",
        },
      ],
    },
    {
      text: "Querying Circles Data",
      link: "/querying",
      items: [
        {
          text: "Query Circles Data",
          link: "/querying-circles-profiles-and-data/query-data",
        },
        {
          text: "Subscribing to Avatar Events",
          link: "/querying-circles-profiles-and-data/subscribing-to-avatar-events",
        },
        {
          text: "Utilizing CirclesQuery (Rust)",
          link: "/querying-circles-profiles-and-data/utilising-circlesquery-class",
        },
        {
          text: "Query Circles Profiles",
          link: "/querying-circles-profiles-and-data/query-circles-profiles",
        },
      ],
    },
    {
      text: "Circles SDK Reference",
      link: "/reference",
      items: [
        {
          text: "Circles SDK Interface (Rust)",
          link: "/circles-sdk-reference/circles-sdk-interface",
        },
        {
          text: "SDK Methods (Rust)",
          link: "/circles-sdk-reference/sdk-methods",
        },
        {
          text: "Circles Events Types (Rust)",
          link: "/circles-sdk-reference/circles-events-types",
        },
      ],
    },
    {
      text: "Developer Support",
      items: [
        { text: "Glossary", link: "/developer-support/glossary" },
        { text: "Circles Tools", link: "/developer-support/circles-tools" },
        {
          text: "Past Hackathon Projects",
          link: "/developer-support/past-hackathon-projects-on-circles",
        },
      ],
    },
    {
      text: "User Guides",
      link: "/user-guides",
      items: [
        {
          text: "Circles Groups",
          link: "/user-guides/circles-groups",
          items: [
            {
              text: "Create a Circles Group",
              link: "/user-guides/circles-groups/create-a-circles-group",
            },
            {
              text: "Technical Group Details",
              link: "/user-guides/circles-groups/technical-group-details",
            },
            {
              text: "Validation and Use Cases",
              link: "/user-guides/circles-groups/validation-and-use-cases",
            },
          ],
        },
        { text: "Contributing Guide", link: "/user-guides/contributing-guide" },
      ],
    },
  ],
  socials: [
    {
      icon: "github",
      link: "https://github.com/deluXtreme/circles-rs",
      label: "circles-rs",
    },
  ],
  topNav: [
    {
      link: "https://docs.rs/circles-sdk/0.1.0/circles_sdk/",
      text: "Rustdocs",
    },
  ],
});
