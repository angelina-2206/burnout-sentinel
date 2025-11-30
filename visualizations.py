import pandas as pd
import matplotlib.pyplot as plt
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import numpy as np
from datetime import datetime, timedelta
import calendar

def create_meeting_distribution_heatmap(df):
    """Create a heatmap showing meeting distribution by day and hour"""
    # Extract day of week and hour
    df['day_of_week'] = df['start_time'].dt.day_name()
    df['hour'] = df['start_time'].dt.hour
    
    # Create pivot table
    pivot = df.groupby(['day_of_week', 'hour']).size().reset_index(name='count')
    
    # Reorder days
    day_order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    pivot['day_of_week'] = pd.Categorical(pivot['day_of_week'], categories=day_order, ordered=True)
    pivot = pivot.pivot(index='day_of_week', columns='hour', values='count').fillna(0)
    
    # Create heatmap with Plotly
    fig = px.imshow(
        pivot.values,
        labels=dict(x="Hour of Day", y="Day of Week", color="Meetings"),
        x=list(range(24)),
        y=day_order,
        color_continuous_scale="Blues",
        aspect="auto"
    )
    
    fig.update_layout(
        xaxis_title="Hour of Day",
        yaxis_title="Day of Week",
        height=400,
        margin=dict(l=0, r=0, t=30, b=0),
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)'
    )
    
    return fig

def create_daily_meeting_chart(daily_breakdown):
    """Create a bar chart showing daily meeting counts"""
    if not daily_breakdown:
        return None
    
    # Convert to DataFrame
    dates = list(daily_breakdown.keys())
    counts = list(daily_breakdown.values())
    
    df = pd.DataFrame({
        'date': pd.to_datetime(dates),
        'count': counts
    })
    
    df = df.sort_values('date')
    
    # Create bar chart with Plotly
    fig = px.bar(
        df,
        x='date',
        y='count',
        labels={'date': 'Date', 'count': 'Number of Meetings'},
        color='count',
        color_continuous_scale="Blues"
    )
    
    fig.update_layout(
        xaxis_title="Date",
        yaxis_title="Number of Meetings",
        height=400,
        margin=dict(l=0, r=0, t=30, b=0),
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)'
    )
    
    return fig

def create_meeting_duration_distribution(df):
    """Create a histogram showing meeting duration distribution"""
    # Create histogram with Plotly
    fig = px.histogram(
        df,
        x='duration_minutes',
        labels={'duration_minutes': 'Duration (minutes)', 'count': 'Number of Meetings'},
        nbins=20,
        color_discrete_sequence=['#1e3a8a']
    )
    
    fig.update_layout(
        xaxis_title="Duration (minutes)",
        yaxis_title="Number of Meetings",
        height=400,
        margin=dict(l=0, r=0, t=30, b=0),
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)'
    )
    
    return fig

def create_after_hours_analysis(df):
    """Create a chart showing after-hours work analysis"""
    # Group by date and check for after-hours work
    df['date'] = df['start_time'].dt.date
    after_hours_by_date = df[df['is_work_hours'] == False].groupby('date').size()
    
    if len(after_hours_by_date) == 0:
        return None
    
    # Convert to DataFrame
    df_after_hours = pd.DataFrame({
        'date': pd.to_datetime(after_hours_by_date.index),
        'count': after_hours_by_date.values
    })
    
    df_after_hours = df_after_hours.sort_values('date')
    
    # Create bar chart with Plotly
    fig = px.bar(
        df_after_hours,
        x='date',
        y='count',
        labels={'date': 'Date', 'count': 'After-Hours Meetings'},
        color='count',
        color_continuous_scale="Reds"
    )
    
    fig.update_layout(
        xaxis_title="Date",
        yaxis_title="Number of After-Hours Meetings",
        height=400,
        margin=dict(l=0, r=0, t=30, b=0),
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)'
    )
    
    return fig

def create_weekly_trends(df):
    """Create charts showing weekly trends"""
    # Meetings by day of week
    df['day_of_week'] = df['start_time'].dt.day_name()
    day_order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    meetings_by_day = df.groupby('day_of_week').size().reindex(day_order, fill_value=0)
    
    # Create bar chart with Plotly
    fig = px.bar(
        x=meetings_by_day.index,
        y=meetings_by_day.values,
        labels={'x': 'Day of Week', 'y': 'Number of Meetings'},
        color=meetings_by_day.values,
        color_continuous_scale="Blues"
    )
    
    fig.update_layout(
        xaxis_title="Day of Week",
        yaxis_title="Number of Meetings",
        height=400,
        margin=dict(l=0, r=0, t=30, b=0),
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)'
    )
    
    return fig

def create_workload_progress_bar(current_value, max_value, title, color="blue"):
    """Create a workload progress bar"""
    percentage = min(100, (current_value / max_value) * 100) if max_value > 0 else 0
    
    # Create a simple bar chart to represent progress
    fig = go.Figure(go.Indicator(
        mode="gauge+number",
        value=current_value,
        domain={'x': [0, 1], 'y': [0, 1]},
        title={'text': title},
        gauge={
            'axis': {'range': [None, max_value]},
            'bar': {'color': color},
            'steps': [
                {'range': [0, max_value*0.5], 'color': "lightgray"},
                {'range': [max_value*0.5, max_value*0.75], 'color': "gray"},
                {'range': [max_value*0.75, max_value], 'color': "darkgray"}
            ],
            'threshold': {
                'line': {'color': "red", 'width': 4},
                'thickness': 0.75,
                'value': current_value
            }
        }
    ))
    
    fig.update_layout(height=200)
    
    return fig