from main import CognitiveLoadBalancer

def test_analysis():
    # Initialize the system
    sentinel = CognitiveLoadBalancer()
    
    # Use sample data
    data_file = "data/sample_data.csv"
    user_id = "web_user_sample"
    
    print(f"Analyzing: {data_file}")
    
    # Run analysis
    try:
        report = sentinel.run_analysis_pipeline(user_id, data_file)
        print("Analysis completed successfully!")
        print(f"Report keys: {report.keys()}")
        return report
    except Exception as e:
        print(f"Error during analysis: {str(e)}")
        import traceback
        traceback.print_exc()
        return None

if __name__ == "__main__":
    test_analysis()