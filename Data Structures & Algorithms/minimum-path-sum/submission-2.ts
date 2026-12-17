class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    minPathSum(grid: number[][]): number {
        const dp = new Array(grid.length).fill(0).map(() => new Array(grid[0].length).fill(0));
        dp[0][0] = grid[0][0];
        // Fill the row and col for the straight path.
        for(let i = 1; i < grid.length; i++){
            dp[i][0] = dp[i-1][0] + grid[i][0];
        }
        for(let j = 1; j < grid[0].length; j++){
            dp[0][j] = dp[0][j-1] + grid[0][j];
        }

        // recurrence
        for(let i = 1; i < grid.length; i++){
            for(let j = 1; j < grid[0].length; j++){
                dp[i][j] = Math.min(
                    dp[i-1][j] + grid[i][j],
                    dp[i][j-1] + grid[i][j]
                );
            }
        }
        return dp.at(-1).at(-1);
        // runtime O(row*cols) Cost to fill cell is O(1) -> fetch from prev subproblem. Space is O(row*col)
    }
}
