#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 2, 3, 4, 4, 5};

    // Sum using vector (includes duplicates)
    int sumVector = 0;
    for (int num : nums) {
        sumVector += num;
    }

    cout << "Sum using vector (with duplicates): " << sumVector << endl;

    // Using unordered_set (duplicates removed automatically)
    unordered_set<int> st(nums.begin(), nums.end());

    int sumSet = 0;
    for (int num : st) {
        sumSet += num;
    }

    cout << "Sum using set (duplicates removed): " << sumSet << endl;

    return 0;
}