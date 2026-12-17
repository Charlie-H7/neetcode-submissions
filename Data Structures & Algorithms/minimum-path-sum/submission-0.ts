class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    minPathSum(grid: number[][]): number {
        let dp = new Array(grid.length).fill(0).map(() => new Array(grid[0].length).fill(0));
        // get the sum for each of the row and cols if we were goin straight
        // Initialize the first row and col ->
        dp[0][0] = grid[0][0]
        for(let i = 1; i < grid.length; i++){
            for(let sum = 0; sum <= i; sum++){
                dp[i][0] += grid[sum][0];
            }
        }
        // Sum over the first col if going in a straight line
        for(let j = 1; j < grid[0].length; j++){
            // for each prev val in the line make the summation (SINCE WE CAN ONLY MOVE DOWN OR RIGHT)
            for(let sum = 0; sum <= j; sum++){ // j inclusive
                dp[0][j] += grid[0][sum];
            }
        }
        // console.log(1)
        // console.log(dp)
        for(let i = 1; i < grid.length; i++){
            // for each cell check adjacent cells
            for(let j = 1; j < grid[0].length; j++){
                // we can only choose to come from the top or right so for each position, we must come from one of these
                dp[i][j] = Math.min(
                    dp[i][j-1] + grid[i][j], // come from the top
                    dp[i-1][j] + grid[i][j] // come from the left
                )
            }
        }
        console.log(dp)
        return dp.at(-1).at(-1);
    }
}
