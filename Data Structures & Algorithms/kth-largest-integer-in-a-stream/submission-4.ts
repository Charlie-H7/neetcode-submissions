// The main idea is the following,
    // MinHeap -> parent is smaller than children (lc !< rc) root is smallest
    // Max heap -> partent is larger than children
        // top-down: fixdown
        // down-top: fixup

class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */

    k: number;
    minHeap: number[];

    // This is used to make like fix after replacin a min heap
    // Used by add, checks if needed to add number to heap
    fixDownMin(idx: number){
        // The whole idea is to compare the number we are checking out with the root, if larger replace call fix down on it
        // While haven't reached a leaf node
        const heapSize = Math.min(this.k, this.minHeap.length);
        while((2*idx) + 1 < heapSize){
            let smallestChildIdx = 2*idx+1; // check lc
            // If right child exists and lc bigger than rc
            if(smallestChildIdx + 1 < heapSize && this.minHeap[smallestChildIdx] > this.minHeap[smallestChildIdx + 1]){
                smallestChildIdx += 1; 
            }
            if(this.minHeap[idx] < this.minHeap[smallestChildIdx]){ // if parent smaller than children, dont change
                break;
            }
            // Swap after getting smallest children
            const tempChild = this.minHeap[smallestChildIdx];
            this.minHeap[smallestChildIdx] = this.minHeap[idx];
            this.minHeap[idx] = tempChild;
            idx = smallestChildIdx;
        }
    }

    // The whole idea of this function is to fix up when adding to the heap when there is enough space when adding to the heap when the number of nodes is smaller than the heap size
    fixUp(idx: number){
        while(Math.floor((idx-1)/2) >= 0){ // While there is an accessible parent
            let parentIdx = Math.floor((idx-1)/2);
            if(this.minHeap[parentIdx] > this.minHeap[idx]){
                let parentTemp = this.minHeap[parentIdx];
                this.minHeap[parentIdx] = this.minHeap[idx]
                this.minHeap[idx] = parentTemp;
                idx = parentIdx;
            }
            else{
                break;
            }
            
        }
    }


    constructor(k: number, nums: number[]) {
        this.k = k;
        this.minHeap = nums;
        // For the first k numbers on the list heapify them in order to make a min heap of size k
        for(let i = k - 1; i >= 0; i--){
            this.fixDownMin(i);
        }
        // Check the remaining ones into the heap
        for(let i = this.k; i < this.minHeap.length; i++){
            if(this.minHeap[i] > this.minHeap[0]){
                this.minHeap[0] = this.minHeap[i];
                this.fixDownMin(0);
            }
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val: number): number {
        // Two cases, Either we want to add a number to an
        if(this.minHeap.length < this.k){
            this.minHeap.push(val);
            this.fixUp(this.minHeap.length - 1);
        }
        else if(this.minHeap[0] < val){
            this.minHeap[0] = val;
            this.fixDownMin(0);
        }
        return this.minHeap[0];
    }
}
