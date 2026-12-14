import { NextResponse } from "next/server";

// LeetCode is not connected yet — set the profile handle here to re-enable it.
const LEETCODE_USERNAME = "";
const FALLBACK_RANKING = 0;
const FALLBACK_SOLVED = 0;

const query = `
  query userProfile($username: String!) {
    matchedUser(username: $username) {
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

export async function GET() {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json({
        ranking: FALLBACK_RANKING,
        solved: FALLBACK_SOLVED,
      });
    }

    const data = await res.json();
    const user = data.data?.matchedUser;

    if (!user) {
      return NextResponse.json({
        ranking: FALLBACK_RANKING,
        solved: FALLBACK_SOLVED,
      });
    }

    const ranking = user.profile?.ranking ?? FALLBACK_RANKING;
    const solved =
      user.submitStatsGlobal?.acSubmissionNum?.find(
        (d: { difficulty: string }) => d.difficulty === "All",
      )?.count ?? FALLBACK_SOLVED;

    return NextResponse.json({ ranking, solved });
  } catch {
    return NextResponse.json({
      ranking: FALLBACK_RANKING,
      solved: FALLBACK_SOLVED,
    });
  }
}
