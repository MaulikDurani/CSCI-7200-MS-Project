# semantic-analyzer-qwen

Instructions for Code Execution:
1) Run detect_evolution_v1.py: this will output a .JSON file with the analyzed data. As of right now, the variable SHORTLIST_SIZE is set to 8 for faster computation, however for more in-depth analysis, change to 15. the output should be stored in the "output_here" directory.
2) Run analyze_stability.py: this will output a .JSON file. the output should be stored in the "output_here" directory.
3) Run generate_report_v1.py: same website look as I shared before, however the data is much more in-depth. the visualization for stability is still a work in progress as I do not know if that is the best way to show how fingerprint signals stay consistent. one thing to note is that the stability analysis is run on "fingerprint_signals.jsonl" and not the signals classifed as "unlinked_change" in the evolution graphs.


# Dynamic Analysis  
1) the code is in the tar file. There is a README file in dynamic_analysis.tar.gz.  
2) run cd .\dynamic_analysis_v2\src\runtime && npm install && cd ../../..