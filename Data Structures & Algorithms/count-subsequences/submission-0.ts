class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s: string, t: string): number {
        const dp = new Array(s.length + 1).fill(0).map(() => new Array(t.length + 1).fill(0));
        for(let i = 0; i < s.length + 1; i++){
            dp[i][0] = 1;
        }

        // Loop over this shit now
        for(let i = 1; i < s.length + 1; i++){
            for(let j = 1; j < t.length + 1; j++){
                // Here is where the logic comes in
                dp[i][j] += dp[i-1][j]; // num ways past i letters
                if(s[i-1] === t[j-1]){
                    // take the diagonal and add it to current number of distinct ways
                    dp[i][j] += dp[i-1][j-1]; // + 1 ? needed for attaching it. I dont think so
                }
            }
        }
        return dp.at(-1).at(-1);
    }
}
